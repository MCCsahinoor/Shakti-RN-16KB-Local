import React, {useCallback, useState} from 'react';
import {View, StyleSheet, Platform} from 'react-native';
import {Colors} from '../../../theme/theme';
import CustomFilters, {IFilterItem} from '../../../components/CustomFilters';
import CustomPageHeader from '../../../components/Header/CustomPageHeader';
import {useDispatch} from 'react-redux';
import {useSelector} from 'react-redux';
import {AppDispatch} from '../../../store';
import {RootState} from '../../../store/rootReducer';
import CustomMonthYearPicker from '../../../components/AllInputs/CustomMonthYearPicker';
import {setFilter, toggleFilter} from '../../../store/reducers/filterSlice';
import {useFocusEffect} from '@react-navigation/native';
import {SchemeReconcilationRepository} from '../../../../infrastructure/repositories/AccountsWithBerger/SchemeReconcilationRepository';
import {GetUserDetailsUseCase} from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import {AuthRepository} from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import {DistributorApplicableDealerListUseCase} from '../../../../domain/useCases/AccountsWithBerger/DistributorApplicableDealerListUseCase';
import {
  IGetDistributorApplicableDealerListVr1Params,
  IGetSchemeReconcilationParams,
} from '../../../../domain/repositories/ISchemeReconcilationRepository';
import {IDistributorApplicableDealerItem} from '../../../../domain/entities/AccountsWithBerger/DistributorApplicableDealerList';
import CustomFlatList from '../../../components/CustomFlatList';
import SchemeReconcilationDealerItem from '../Components/SchemeReconcilation/SchemeReconcilationDealerItem';
import SchemeReconcilationShimmer from '../Components/SchemeReconcilation/SchemeReconcilationShimmer';
import {useSearchAndLoadMore} from '../../../hooks/useSearchAndLoadMore';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import {GetSchemeReconcilationUseCase} from '../../../../domain/useCases/AccountsWithBerger/GetSchemeReconcilationUseCase';
import moment from 'moment';
import {CommonToastModel} from '../../../utils/ToastMessageModel';
import RNFS from 'react-native-fs';
import {getFileIcon} from '../../../utils/getFileIcon';
import CustomPdfViewer from '../../../components/CustomPdfViewer';

const SchemeReconcilation = ({navigation}: {navigation: any}) => {
  const dispatch = useDispatch<AppDispatch>();
  const {isOpen} = useSelector((state: RootState) => state.filter);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [isLoading, setIsLoading] = useState(true);
  const [isApiCall, setIsApiCall] = useState(false);
  const [dealerList, setDealerList] = useState<
    IDistributorApplicableDealerItem[]
  >([]);
  const [selectedUserId, setSelectedUserId] = useState<string>('');
  const [downloadingDealers, setDownloadingDealers] = useState<{
    [key: string]: boolean;
  }>({});
  const [showPdfViewer, setShowPdfViewer] = useState(false);
  const [pdfFilePath, setPdfFilePath] = useState<string | null>(null);

  const {setSearchQuery, loadMoreData, hasMore, loadMore, resetLoadMore} =
    useSearchAndLoadMore(dealerList, ['dealer_code', 'dealer_name'], {
      itemsPerPage: 10,
      initialPage: 1,
    });

  const schemeReconcilationRepository = new SchemeReconcilationRepository();
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const distributorApplicableDealerListUseCase =
    new DistributorApplicableDealerListUseCase(schemeReconcilationRepository);
  const getSchemeReconcilationUseCase = new GetSchemeReconcilationUseCase(
    schemeReconcilationRepository,
  );

  useFocusEffect(
    useCallback(() => {
      GetDistributorApplicableDealerListVr1();
      dispatch(setFilter({isOpen: true}));
      return () => {
        setIsApiCall(false);
        setDealerList([]);
        resetLoadMore();
        // Clean up any downloaded PDF file
        if (pdfFilePath) {
          RNFS.exists(pdfFilePath).then(exists => {
            if (exists) {
              RNFS.unlink(pdfFilePath).catch(error => {
                console.log('Error cleaning up file on unmount:', error);
              });
            }
          });
        }
      };
    }, []),
  );

  const GetDistributorApplicableDealerListVr1 = async () => {
    try {
      setIsLoading(true);
      const userDetails = getUserDetailsUseCase.execute();
      setSelectedUserId(userDetails?.default_dlr_code || '');
      if (!userDetails) {
        setIsLoading(false);
        return;
      }
      setIsApiCall(true);
      const credentials: IGetDistributorApplicableDealerListVr1Params = {
        Dlr_Code: userDetails.default_dlr_code,
      };
      const res = await distributorApplicableDealerListUseCase.execute(
        credentials,
      );
      if (res.isValid) {
        setDealerList(res.result);
      }
    } catch (error) {
      console.log('Error fetching dealer list:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const GetSchemeReconcilation_Vr1 = async (dealerCode: string) => {
    try {
      setDownloadingDealers(prev => ({
        ...prev,
        [dealerCode]: true,
      }));

      const credentials: IGetSchemeReconcilationParams = {
        yr: moment(selectedDate).format('YYYY').toString(),
        mnth: moment(selectedDate).format('MM').toString(),
        selectDlr: dealerCode,
      };
      console.log('Credentials:', credentials);
      const res = await getSchemeReconcilationUseCase.execute(credentials);
      console.log('Scheme reconcilation:', res);

      if (res && res.UserValid?.ValidUserYN === 'Y') {
        if (res.NoOfRecord !== 0) {
          const url = res.Msg.en;
          if (url) {
            await downloadAndOpenFile(url, dealerCode);
          } else {
            CommonToastModel('error', 'No file URL found', 3000);
            setDownloadingDealers(prev => ({
              ...prev,
              [dealerCode]: false,
            }));
          }
        } else {
          CommonToastModel('error', res.Msg.en || 'No records found', 3000);
          setDownloadingDealers(prev => ({
            ...prev,
            [dealerCode]: false,
          }));
        }
      } else {
        CommonToastModel('error', res.Msg.en || 'Invalid user', 3000);
        setDownloadingDealers(prev => ({
          ...prev,
          [dealerCode]: false,
        }));
      }
    } catch (error) {
      console.log('Error fetching scheme reconcilation:', error);
      CommonToastModel('error', 'Failed to fetch scheme reconciliation', 3000);
      setDownloadingDealers(prev => ({
        ...prev,
        [dealerCode]: false,
      }));
    }
  };

  const downloadAndOpenFile = async (url: string, dealerCode: string) => {
    if (url) {
      console.log('Downloading file:', url);
      const fileName = url.substring(url.lastIndexOf('/') + 1);
      const downloadPath = `${RNFS.DocumentDirectoryPath}/${fileName}`;

      try {
        const download = RNFS.downloadFile({
          fromUrl: url,
          toFile: downloadPath,
        });

        const response = await download.promise;
        console.log('Download complete');

        if (response.statusCode === 200) {
          // Check if file exists and has content
          const exists = await RNFS.exists(downloadPath);
          if (exists) {
            const stat = await RNFS.stat(downloadPath);
            if (stat.size && stat.size > 0) {
              setPdfFilePath(downloadPath);
              setShowPdfViewer(true);
              CommonToastModel('success', 'File downloaded successfully', 3000);
            } else {
              throw new Error('Downloaded file is empty');
            }
          } else {
            throw new Error('File not found after download');
          }
        } else {
          throw new Error('Download failed');
        }
      } catch (err) {
        console.log('Download failed:', err);
        CommonToastModel('error', 'Failed to download file', 3000);
      } finally {
        setDownloadingDealers(prev => ({
          ...prev,
          [dealerCode]: false,
        }));
      }
    } else {
      console.log('Invalid file URL.');
      CommonToastModel('error', 'Invalid file URL', 3000);
      setDownloadingDealers(prev => ({
        ...prev,
        [dealerCode]: false,
      }));
    }
  };

  const handleDealerPress = (dealerCode: string) => {
    setSelectedUserId(dealerCode);
    GetSchemeReconcilation_Vr1(dealerCode);
  };

  const handleSearch = (value: string) => {
    setSearchQuery(value);
    resetLoadMore();
  };

  const handleClosePdfViewer = async () => {
    setShowPdfViewer(false);
    // Clean up the downloaded file
    if (pdfFilePath) {
      try {
        const exists = await RNFS.exists(pdfFilePath);
        if (exists) {
          await RNFS.unlink(pdfFilePath);
          console.log('Cleaned up downloaded file:', pdfFilePath);
        }
      } catch (error) {
        console.log('Error cleaning up file:', error);
      }
    }
    setPdfFilePath(null);
  };

  const filterItems: IFilterItem[] = [
    {
      id: 'monthYear',
      width: 'full',
      component: (
        <CustomMonthYearPicker
          value={selectedDate}
          onChange={setSelectedDate}
          minimumDate={new Date(2001, 0)}
          maximumDate={new Date(2030, 11)}
          placeholder="Select Month & Year"
          requiredStar={true}
        />
      ),
    },
  ];

  return (
    <View style={styles.mainContainer}>
      <CustomPageHeader
        navigation={navigation}
        headerTitle={'Scheme Reconcilation'}
        borderRadius={10}
      />
      <CustomFilters
        filterItems={filterItems}
        showLocalSearch={true}
        showOnlyLocalSearch={false}
        disableLocalSearch={dealerList.length === 0}
        onSearch={handleSearch}
        isOpen={isOpen}
        onToggle={() => dispatch(toggleFilter())}
        title="Search Filters"
      />
      {isLoading ? (
        <View style={{marginHorizontal: 10, marginTop: 10}}>
          <CustomShimmerEffect
            count={8}
            customComponent={<SchemeReconcilationShimmer />}
            height={350}
            width="100%"
            borderRadius={8}
          />
        </View>
      ) : (
        <CustomFlatList
          data={loadMoreData}
          renderItem={({item}) => (
            <SchemeReconcilationDealerItem
              item={item}
              isSelected={selectedUserId === item.dealer_code}
              onPress={handleDealerPress}
              isDownloading={downloadingDealers[item.dealer_code] || false}
            />
          )}
          keyExtractor={(item, index) => item.dealer_code + index}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
          isApiCall={isApiCall}
          showShimmer={true}
          shimmerComponent={<SchemeReconcilationShimmer />}
          shimmerHeight={350}
          shimmerWidth="100%"
          shimmerBorderRadius={8}
          shimmerCount={1}
          onEndReached={loadMore}
          onEndReachedThreshold={0.5}
          hasMore={hasMore}
        />
      )}
      {showPdfViewer && pdfFilePath && (
        <CustomPdfViewer
          visible={showPdfViewer}
          filePath={pdfFilePath}
          onClose={handleClosePdfViewer}
          showShare={true}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: Colors.pageBackground,
  },
  listContainer: {
    padding: 10,
  },
});

export default SchemeReconcilation;
