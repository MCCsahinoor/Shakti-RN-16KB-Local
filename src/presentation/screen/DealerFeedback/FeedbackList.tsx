import React, { useCallback, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import CustomInnerPageHeader from '../../components/Header/CustomInnerPageHeader';
import CustomFlatList from '../../components/CustomFlatList';
import { Colors } from '../../theme/theme';
import FeedbackListItem, {
  FeedbackListItemModel,
} from './Components/FeedbackListItem';
import FeedbackListShimmer from './Components/FeedbackListShimmer';
import { useSearchAndLoadMore } from '../../hooks/useSearchAndLoadMore';
import { DealerFeedbackRepository } from '../../../infrastructure/repositories/DealerFeedback/DealerFeedbackRepository';
import { GetDealerFeedbackListUseCase } from '../../../domain/useCases/DealerFeedback/GetDealerFeedbackList';
import { CheckFeedbackMonthsGapUseCase } from '../../../domain/useCases/DealerFeedback/CheckFeedbackMonthsGap';
import { useFocusEffect } from '@react-navigation/native';
import { useUserDetails } from '../../hooks/userDetailsHooks';
import RNFS from 'react-native-fs';
import { CommonToastModel } from '../../utils/ToastMessageModel';
import CustomPdfViewer from '../../components/CustomPdfViewer';
import CustomDownloadModal from '../../components/CustomDownloadModal';
import CustomFabButton from '../../components/AllInputs/CustomFabButton';
import CustomShimmerEffect from '../../components/CustomShimmerEffect';

const FeedbackList = ({ navigation }: { navigation: any }) => {
  const [feedbacks, setFeedbacks] = useState<FeedbackListItemModel[]>([]);
  const [isListLoading, setIsListLoading] = useState(true);
  const [isEligibilityLoading, setIsEligibilityLoading] = useState(true);
  const [canAddFeedback, setCanAddFeedback] = useState(false);
  const [downloading, setDownloading] = useState<Record<string, boolean>>({});
  const [pdfFilePath, setPdfFilePath] = useState<string | null>(null);
  const [showPdfViewer, setShowPdfViewer] = useState(false);
  const [showDownloadModal, setShowDownloadModal] = useState(false);
  const { userDetails, fetchUserDetails } = useUserDetails();

  const repo = new DealerFeedbackRepository()
  const getFeedbackListUseCase = new GetDealerFeedbackListUseCase(repo)
  const checkFeedbackMonthsGapUseCase = new CheckFeedbackMonthsGapUseCase(repo)



  const { loadMoreData, hasMore, loadMore, resetLoadMore } =
    useSearchAndLoadMore(feedbacks, ['title', 'id', 'dealerName', 'otherFeedback'], {
      itemsPerPage: 10,
      initialPage: 1,
      onlyLoadMore: true,
    });

  const fetchFeedbackList = useCallback(async () => {
    try {
      setIsListLoading(true);
      const data = await getFeedbackListUseCase.execute();
      const mapped: FeedbackListItemModel[] = (data || []).map(item => ({
        id: String(item.HeaderId ?? ''),
        title: item.DealerName || `Dealer Feedback #${item.HeaderId ?? ''}`,
        date: item.CreatedDate || '',
        pdfLink: item.PdfLink,
        otherFeedback: item.OtherFeedback,
        dealerName: item.DealerName,
      }));
      setFeedbacks(mapped);
      resetLoadMore();
    } catch (error) {
      setFeedbacks([]);
    } finally {
      setIsListLoading(false);
    }
  }, [getFeedbackListUseCase, resetLoadMore]);

  const fetchEligibility = useCallback(async () => {
    try {
      setIsEligibilityLoading(true);

      const dealerCode = (userDetails as any)?.dealerCode || '';

      const eligibility = await checkFeedbackMonthsGapUseCase.execute({
        dealer_code: dealerCode,
      });

      setCanAddFeedback(eligibility?.IsAllowed ?? false);
    } catch (error) {
      setCanAddFeedback(false);
    }
    finally {
      setIsEligibilityLoading(false);
    }
  }, [userDetails]);

  useFocusEffect(
    useCallback(() => {
      fetchFeedbackList();
      fetchEligibility();
      return () => {
        setIsListLoading(true);
        setIsEligibilityLoading(true);
        setCanAddFeedback(false);
        setDownloading({});
        setPdfFilePath(null);
        setShowPdfViewer(false);
        setShowDownloadModal(false);
        setFeedbacks([]);
      };
    }, []),
  );

  const handleNavigate = useCallback(
    (item: FeedbackListItemModel) => {
      navigation.navigate('MainStack', {
        screen: 'DealerFeedback',
        params: { hdrId: item.id, otherFeedback: item.otherFeedback ?? '' },
      });
    },
    [navigation],
  );

  const handleDownload = useCallback(
    async (item: FeedbackListItemModel) => {
      const url = item.pdfLink;
      if (!url) {
        CommonToastModel('error', 'No file available', 3000);
        return;
      }
      try {
        setShowDownloadModal(true);
        setDownloading(prev => ({ ...prev, [item.id]: true }));
        const fileName = url.substring(url.lastIndexOf('/') + 1) || `feedback_${item.id}.pdf`;
        const downloadPath = `${RNFS.DocumentDirectoryPath}/${fileName}`;
        const download = RNFS.downloadFile({ fromUrl: url, toFile: downloadPath });
        const res = await download.promise;
        if (res.statusCode === 200) {
          const exists = await RNFS.exists(downloadPath);
          if (exists) {
            const stat = await RNFS.stat(downloadPath);
            if (stat.size && stat.size > 0) {
              CommonToastModel('success', 'File downloaded successfully', 3000);

              setPdfFilePath(downloadPath);
              setShowPdfViewer(true);
            } else {
              throw new Error('Downloaded file is empty');
            }
          } else {
            throw new Error('File not found after download');
          }
        } else {
          throw new Error('Download failed');
        }
      } catch (error) {
        CommonToastModel('error', 'Failed to download file', 3000);
      } finally {
        setDownloading(prev => ({ ...prev, [item.id]: false }));
        setShowDownloadModal(false);
      }
    },
    [],
  );

  const renderItem = ({ item }: { item: FeedbackListItemModel }) => (
    <FeedbackListItem
      item={item}
      onNavigate={handleNavigate}
      onDownload={handleDownload}
      isDownloading={!!downloading[item.id]}
    />
  );

  const handleAddNew = useCallback(() => {
    navigation.navigate('MainStack', {
      screen: 'DealerFeedback',
    });
  }, [navigation]);

  const handleClosePdfViewer = useCallback(async () => {
    setShowPdfViewer(false);
    if (pdfFilePath) {
      try {
        const exists = await RNFS.exists(pdfFilePath);
        if (exists) {
          await RNFS.unlink(pdfFilePath);
        }
      } catch (error) {
        // ignore cleanup errors
      } finally {
        setPdfFilePath(null);
      }
    }
  }, [pdfFilePath]);

  return (
    <View style={styles.container}>
      <CustomInnerPageHeader navigation={navigation} headerTitle={'Feedback List'} />
      {isListLoading || isEligibilityLoading ? (
        <View style={styles.shimmerWrapper}>
          <CustomShimmerEffect count={8} customComponent={<FeedbackListShimmer />} />
        </View>
      ) : (
        <CustomFlatList
          data={loadMoreData}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          isApiCall={!isListLoading}
          onEndReached={loadMore}
          onEndReachedThreshold={0.5}
          hasMore={hasMore}
        />
      )}

      {canAddFeedback && (
        <CustomFabButton onPress={handleAddNew} name="plus" />
      )}

      {showPdfViewer && pdfFilePath && (
        <CustomPdfViewer
          visible={showPdfViewer}
          filePath={pdfFilePath}
          onClose={handleClosePdfViewer}
          showShare={true}
        />
      )}

      <CustomDownloadModal
        visible={showDownloadModal}
        onRequestClose={() => setShowDownloadModal(false)}
        title="Downloading Feedback"
        subtitle="Please wait while we prepare your Feedback PDF"
        progressText="Processing..."
        footerText="Your PDF will be ready shortly"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.full_white,
  },
  listContent: {
    padding: 16,
  },
  shimmerWrapper: {
    padding: 16,
  },
});

export default FeedbackList;
