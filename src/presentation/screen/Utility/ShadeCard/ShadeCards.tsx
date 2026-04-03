import React, {useCallback, useEffect, useState} from 'react';
import {
  ActivityIndicator,
  Image,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';
import {useFocusEffect} from '@react-navigation/native';
import FontAwesome from 'react-native-vector-icons/FontAwesome5';

import styles from './style';
import {ShadeCardListRepository} from '../../../../infrastructure/repositories/utility/ShadeCardListRepository';
import {GetShadeCardListUseCase} from '../../../../domain/useCases/ShadeCard/ShadeCardList.usecase';
import {CommonToastModel} from '../../../utils/ToastMessageModel';
import CustomPageHeader from '../../../components/Header/CustomPageHeader';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import CustomCards from '../../../components/CustomCards';
import {Colors, Fonts} from '../../../theme/theme';
import {ShadeCardListProps} from '../../../../domain/entities/ShadeCards/ShadeCardListData';
import {ShadeCardDetailsDataProps} from '../../../../domain/entities/ShadeCards/ShadeCardDetailsData';
import {GetUserDetailsUseCase} from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import {AuthRepository} from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import {useUserDetails} from '../../../hooks/userDetailsHooks';
import RNFS from 'react-native-fs';
import CustomPdfViewer from '../../../components/CustomPdfViewer';
import CustomDownloadModal from '../../../components/CustomDownloadModal';
import ShadeCardShimmer from './Components/ShadeCardShimmer';
import NoDataFound from '../../../components/NoDataFound';

const ShadeCards = ({navigation}: any) => {
  const repository = new ShadeCardListRepository();
  const getShadeCardListUseCase = new GetShadeCardListUseCase(repository);
  const {isLoading, userDetails, fetchUserDetails} = useUserDetails();

  const [shadeCards, setShadeCards] = useState<ShadeCardListProps[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [errors, setErrors] = useState<{[key: number]: boolean}>({});
  const [userDetailsData, setUserDetailsData] = useState<any>(null);

  const [pdfFilePath, setPdfFilePath] = useState<string | null>(null);
  const [showPdfViewer, setShowPdfViewer] = useState(false);
  const [downloadingDealers, setDownloadingDealers] = useState<{
    [key: string]: boolean;
  }>({});
  const [showDownloadModal, setShowDownloadModal] = useState(false);

  useEffect(() => {
    if (!userDetailsData && userDetails) {
      setUserDetailsData(userDetails);
    }
  }, [userDetails]);

  useEffect(() => {
    if (!userDetails) {
      fetchUserDetails();
    }
  }, []);

  const fetchShadeCards = async (userData: any) => {
    console.log('userData', userData);
    try {
      setLoading(true);
      const depotCode = userData?.userDepot?.[0]?.appl_depot_code;
      if (!depotCode) {
        CommonToastModel('error', 'Depot code not found', 3000);
        return;
      }
      const data = await getShadeCardListUseCase.execute({
        depot_codes: [depotCode || ''],
        keyword: '',
      });

      const formattedData = data.shadeCardList.map((item: any) => ({
        ...item,
        isSelected: false,
      }));

      setShadeCards(formattedData);
    } catch (error: any) {
      CommonToastModel(
        'error',
        error.message || 'Failed to fetch shade cards',
        5000,
      );
    } finally {
      setLoading(false);
    }
  };

  const handleImageError = (index: number) => {
    setErrors(prev => ({...prev, [index]: true}));
  };

  const extractFileName = (url: string): string => {
    const cleanUrl = url.split('?')[0];
    return cleanUrl.substring(cleanUrl.lastIndexOf('/') + 1);
  };

  const downloadAndOpenFile = async (url: string, dealerCode: string) => {
    if (downloadingDealers[dealerCode]) return;

    setDownloadingDealers(prev => ({...prev, [dealerCode]: true}));
    setShowDownloadModal(true);

    if (url) {
      const fileName = extractFileName(url);
      const downloadPath = `${RNFS.DocumentDirectoryPath}/${fileName}`;

      try {
        const download = RNFS.downloadFile({
          fromUrl: url,
          toFile: downloadPath,
        });
        const response = await download.promise;

        if (response.statusCode === 200) {
          const exists = await RNFS.exists(downloadPath);
          const stat = exists ? await RNFS.stat(downloadPath) : null;

          if (stat?.size && stat.size > 0) {
            setPdfFilePath(downloadPath);
            setShowPdfViewer(true);
            CommonToastModel('success', 'File downloaded successfully', 3000);
          } else {
            throw new Error('Downloaded file is empty');
          }
        } else {
          throw new Error('Download failed');
        }
      } catch (err) {
        console.log('Download failed:', err);
        CommonToastModel('error', 'Failed to download file', 3000);
      } finally {
        setDownloadingDealers(prev => ({...prev, [dealerCode]: false}));
        setShowDownloadModal(false);
      }
    } else {
      CommonToastModel('error', 'Invalid file URL', 3000);
      setDownloadingDealers(prev => ({...prev, [dealerCode]: false}));
    }
  };

  const handleClosePdfViewer = async () => {
    setShowPdfViewer(false);

    if (pdfFilePath) {
      try {
        const exists = await RNFS.exists(pdfFilePath);
        if (exists) await RNFS.unlink(pdfFilePath);
      } catch (error) {
        console.log('Error cleaning up file:', error);
      }
    }

    setPdfFilePath(null);
  };

  useFocusEffect(
    useCallback(() => {
      if (userDetailsData) fetchShadeCards(userDetailsData);
      return () => {
        setShadeCards([]);
        setErrors({});
      };
    }, [userDetailsData]),
  );

  return (
    <>
      <CustomPageHeader
        navigation={navigation}
        headerTitle="Shade Cards"
        height={100}
      />

      <ScrollView style={{backgroundColor: Colors.pageBackground}}>
        {loading ? (
          <ShadeCardShimmer />
        ) : shadeCards.length === 0 ? (
          <View style={{marginTop: 100, alignItems: 'center'}}>
            <NoDataFound isApiCall={true} />
          </View>
        ) : (
          shadeCards.map((category, categoryIndex) => (
            <View key={categoryIndex}>
              <Text style={{...styles.headerText, paddingHorizontal: 15}}>
                {category.shade_card_category_name}
              </Text>

              <View style={styles.container}>
                {category.shade_card_details?.map((card, cardIndex) => (
                  <View key={cardIndex} style={{marginBottom: 10}}>
                    <CustomCards>
                      <View style={styles.bookletStyle}>
                        <View style={{width: '25%'}}>
                          {errors[cardIndex] ? (
                            <Image
                              source={require('../../../assets/images/no-picture.png')}
                              style={{
                                height: 80,
                                width: '100%',
                                resizeMode: 'cover',
                              }}
                            />
                          ) : (
                            <Image
                              source={{uri: card.image_url}}
                              style={{
                                height: 80,
                                width: '100%',
                                resizeMode: 'cover',
                                borderRadius: 10,
                              }}
                              onError={() => handleImageError(cardIndex)}
                            />
                          )}
                        </View>

                        <Pressable
                          style={{...styles.bookletContent, width: '75%'}}
                          onPress={() =>
                            downloadAndOpenFile(card.doc_url, String(card.id))
                          }>
                          <Text style={styles.bookletText}>
                            {card.shade_card_name}
                          </Text>
                          {downloadingDealers[card.id] ? (
                            <ActivityIndicator
                              size="small"
                              color={Colors.color_bg}
                            />
                          ) : (
                            <FontAwesome
                              name="download"
                              size={16}
                              color={Colors.color_black}
                            />
                          )}
                        </Pressable>
                      </View>
                    </CustomCards>
                  </View>
                ))}
              </View>
            </View>
          ))
        )}
      </ScrollView>
      <CustomDownloadModal
        visible={showDownloadModal}
        onRequestClose={() => setShowDownloadModal(false)}
        title="Downloading Report"
        subtitle="Please wait while we prepare your report"
        progressText="Processing..."
        footerText="Your PDF will be ready shortly"
      />

      {showPdfViewer && pdfFilePath && (
        <CustomPdfViewer
          visible={showPdfViewer}
          filePath={pdfFilePath}
          onClose={handleClosePdfViewer}
          showShare={true}
        />
      )}
    </>
  );
};

export default ShadeCards;
