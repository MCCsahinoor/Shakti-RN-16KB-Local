import React, {useCallback, useState} from 'react';
import {View, StyleSheet} from 'react-native';
import {SakshamStockReceiptRepository} from '../../../../infrastructure/repositories/SakshamCCDistributor/SakshamStockReceiptRepository';
import {RetailerInvoiceListUseCase} from '../../../../domain/useCases/SakshamCCDistributor/RetailerInvoiceListUseCase';
import {useFocusEffect} from '@react-navigation/native';
import {IGetStockReceiptListParams} from '../../../../domain/repositories/ISakshamStockReceiptRepository';
import {Colors, Fonts} from '../../../theme/theme';
import CustomPageHeader from '../../../components/Header/CustomPageHeader';
import CustomFilters, {IFilterItem} from '../../../components/CustomFilters';
import {setFilter, toggleFilter} from '../../../store/reducers/filterSlice';
import moment from 'moment';
import CustomDateRangePicker from '../../../components/AllInputs/CustomDateRangePicker';
import {GenerateInvoiceReportVr1UseCase} from '../../../../domain/useCases/SakshamCCDistributor/GenerateInvoiceReportVr1UseCase';
import {SakshamInvoiceHistoryRepository} from '../../../../infrastructure/repositories/SakshamCCDistributor/SakshamInvoiceHistoryRepository';
import {useDispatch, useSelector} from 'react-redux';
import {AppDispatch} from '../../../store';
import {RootState} from '../../../store';
import {useSearchAndLoadMore} from '../../../hooks/useSearchAndLoadMore';
import CustomButton from '../../../components/AllInputs/CustomButtons';
import {GetUserDetailsUseCase} from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import {AuthRepository} from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import {RetailerInvoiceItem} from '../../../../domain/entities/SakshamCCDistributor/RetailerInvoiceListResponse.entities';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import CustomFlatList from '../../../components/CustomFlatList';
import {CommonToastModel} from '../../../utils/ToastMessageModel';
import RNFS from 'react-native-fs';
import CustomPdfViewer from '../../../components/CustomPdfViewer';
import CustomDownloadModal from '../../../components/CustomDownloadModal';
import {IGenerateInvoiceReportVr1Params} from '../../../../domain/repositories/ISakshamInvoiceHistoryRepository';
import StockReceiptItem from '../Components/SakshamStockReceipt/StockReceiptItem';
import StockReceiptItemShimmer from '../Components/SakshamStockReceipt/StockReceiptShimmer';
import {COMMON_APP_ROUTE_NAME} from '../../../routes/CommonAppRoutes';

const SakshamStockReceipt = ({navigation}: any) => {
  const sakshamStockReceiptRepository = new SakshamStockReceiptRepository();
  const retailerInvoiceListUseCase = new RetailerInvoiceListUseCase(
    sakshamStockReceiptRepository,
  );
  const sakshamInvoiceHistoryRepository = new SakshamInvoiceHistoryRepository();
  const generateInvoiceReportVr1UseCase = new GenerateInvoiceReportVr1UseCase(
    sakshamInvoiceHistoryRepository,
  );
  const [stockReceiptList, setStockReceiptList] = useState<
    RetailerInvoiceItem[]
  >([]);
  const dispatch = useDispatch<AppDispatch>();
  const {isOpen} = useSelector((state: RootState) => state.filter);
  const [isLoading, setIsLoading] = useState(false);
  const [fromDate, setFromDate] = useState(
    moment().subtract(7, 'd').format('DD-MM-YYYY'),
  );
  const [toDate, setToDate] = useState(moment().format('DD-MM-YYYY'));
  const [dateRangeVisible, setDateRangeVisible] = useState(false);
  const [isApiCall, setIsApiCall] = useState(false);
  const [downloadingInvoices, setDownloadingInvoices] = useState<{
    [key: string]: boolean;
  }>({});
  const [showPdfViewer, setShowPdfViewer] = useState(false);
  const [pdfFilePath, setPdfFilePath] = useState<string | null>(null);
  const [showDownloadModal, setShowDownloadModal] = useState(false);
  const [downloadingInvoiceId, setDownloadingInvoiceId] = useState<string>('');
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);

  const {
    loadMoreData,
    hasMore,
    loadMore,
    resetLoadMore,
    searchQuery,
    setSearchQuery,
    resetSearch,
  } = useSearchAndLoadMore(
    stockReceiptList,
    ['InvoiceDisplayId', 'InvoiceDate'],
    {
      itemsPerPage: 10,
      initialPage: 1,
      onlyLoadMore: false,
    },
  );

  useFocusEffect(
    useCallback(() => {
      dispatch(setFilter({isOpen: true}));
      getStockReceiptList();
      return () => {
        dispatch(setFilter({isOpen: false}));
        setIsApiCall(false);
        setStockReceiptList([]);
        resetLoadMore();
        resetSearch();
      };
    }, []),
  );

  const onSelectDateRange = (from: string, to: string) => {
    setFromDate(from);
    setToDate(to);
  };

  const handleReset = () => {
    setFromDate(moment().subtract(7, 'd').format('DD-MM-YYYY'));
    setToDate(moment().format('DD-MM-YYYY'));
    setStockReceiptList([]);
    resetSearch();
    setIsLoading(false);
    setIsApiCall(false);
  };

  const handleSearch = () => {
    getStockReceiptList();
  };

  const handleLocalSearch = (value: string) => {
    setSearchQuery(value);
    resetLoadMore();
  };

  const getStockReceiptList = async () => {
    try {
      setIsLoading(true);
      setIsApiCall(true);
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) {
        setIsLoading(false);
        return;
      }
      const params: IGetStockReceiptListParams = {
        rtlr_code: userDetails.userId,
        fdate: moment(fromDate, 'DD-MM-YYYY').format('DD/MM/YYYY'),
        tdate: moment(toDate, 'DD-MM-YYYY').format('DD/MM/YYYY'),
      };
      const res = await retailerInvoiceListUseCase.execute(params);
      console.log('retailerInvoiceList ==> ', res);
      if (res && res.InvoiceList && res.InvoiceList.length > 0) {
        setStockReceiptList(res.InvoiceList);
        resetSearch();
      } else {
        setStockReceiptList([]);
        resetSearch();
      }
    } catch (error) {
      console.log('error ==> ', error);
      setStockReceiptList([]);
    } finally {
      setIsLoading(false);
    }
  };

  const getInvoiceLink = async (invoiceId: string) => {
    try {
      setDownloadingInvoices(prev => ({
        ...prev,
        [invoiceId]: true,
      }));
      setDownloadingInvoiceId(invoiceId);
      setShowDownloadModal(true);

      const params: IGenerateInvoiceReportVr1Params = {
        invoiceId: invoiceId,
      };
      const res = await generateInvoiceReportVr1UseCase.execute(params);

      if (res && res.isValid) {
        const url = res.downloadLink;
        if (url) {
          await downloadAndOpenFile(url, invoiceId);
        } else {
          CommonToastModel('error', 'No file URL found', 3000);
          setDownloadingInvoices(prev => ({
            ...prev,
            [invoiceId]: false,
          }));
          setShowDownloadModal(false);
        }
      } else {
        CommonToastModel('error', 'No invoice found', 3000);
        setDownloadingInvoices(prev => ({
          ...prev,
          [invoiceId]: false,
        }));
        setShowDownloadModal(false);
      }
    } catch (error) {
      console.log('Error downloading invoice:', error);
      CommonToastModel('error', 'Failed to download invoice', 3000);
      setDownloadingInvoices(prev => ({
        ...prev,
        [invoiceId]: false,
      }));
      setShowDownloadModal(false);
    }
  };

  const downloadAndOpenFile = async (url: string, invoiceId: string) => {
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
        setDownloadingInvoices(prev => ({
          ...prev,
          [invoiceId]: false,
        }));
        setShowDownloadModal(false);
      }
    } else {
      console.log('Invalid file URL.');
      CommonToastModel('error', 'Invalid file URL', 3000);
      setDownloadingInvoices(prev => ({
        ...prev,
        [invoiceId]: false,
      }));
      setShowDownloadModal(false);
    }
  };

  const handleClosePdfViewer = async () => {
    setShowPdfViewer(false);
    setPdfFilePath(null);
  };

  const handleNavigateToDetails = (item: RetailerInvoiceItem) => {
    navigation.navigate('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.SakshamStockReceiptDetails,
      params: {
        stockReceipt: item,
      },
    });
  };

  const renderStockReceiptItem = ({item}: {item: any}) => {
    return (
      <StockReceiptItem
        key={`${item.InvoiceId}-${item.index || 0}`}
        item={item}
        index={item.index || 0}
        isDownloading={downloadingInvoices[item.InvoiceId] || false}
        onDownload={getInvoiceLink}
        onNavigate={handleNavigateToDetails}
      />
    );
  };

  const filterItems: IFilterItem[] = [
    {
      id: 'dateRange',
      width: 'full',
      component: (
        <CustomDateRangePicker
          label="Date Range"
          selectedFromDate={fromDate}
          selectedToDate={toDate}
          onSelectDateRange={onSelectDateRange}
          isVisible={dateRangeVisible}
          setIsVisible={setDateRangeVisible}
          required={true}
          defaultDateGap={7}
          minDate={moment().subtract(1, 'year').format('DD-MM-YYYY')}
          maxDate={moment().format('DD-MM-YYYY')}
        />
      ),
    },
  ];

  const actionButtons = (
    <>
      <CustomButton
        title="Reset"
        onPress={handleReset}
        paddingVertical={8}
        paddingHorizontal={24}
        fontSize={14}
        disabled={isLoading}
        isAPICall={false}
        radius={8}
        type="Stroked"
        bgColor={Colors.primary_shades_bg_5}
        iconName="refresh"
        iconFamily="FontAwesome"
      />
      <CustomButton
        title="Search"
        onPress={handleSearch}
        paddingVertical={8}
        paddingHorizontal={24}
        fontSize={14}
        disabled={isLoading}
        isAPICall={false}
        radius={8}
        type="Flat"
        bgColor={Colors.primary_shades_bg_5}
        useGradient={true}
        gradientColors={[
          Colors.primary_shades_bg_2,
          Colors.primary_shades_bg_5,
        ]}
        iconName="search"
        iconFamily="FontAwesome"
        iconPosition="left"
      />
    </>
  );

  return (
    <View style={styles.mainContainer}>
      <CustomPageHeader
        navigation={navigation}
        headerTitle={'Retailer Invoice'}
        borderRadius={10}
      />
      <CustomFilters
        filterItems={filterItems}
        actionButtons={actionButtons}
        showLocalSearch={true}
        onSearch={handleLocalSearch}
        searchValue={searchQuery}
        isOpen={isOpen}
        onToggle={() => dispatch(toggleFilter())}
        title="Search Filters"
      />

      <View style={styles.contentContainer}>
        {isLoading ? (
          <View style={{marginHorizontal: 10, marginTop: 10}}>
            <CustomShimmerEffect
              count={8}
              height={120}
              borderRadius={12}
              customComponent={<StockReceiptItemShimmer />}
            />
          </View>
        ) : (
          <CustomFlatList
            data={loadMoreData}
            renderItem={renderStockReceiptItem}
            keyExtractor={(item, idx) => item.InvoiceId || idx.toString()}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            showShimmer={true}
            shimmerComponent={<StockReceiptItemShimmer />}
            shimmerCount={3}
            shimmerHeight={120}
            shimmerBorderRadius={12}
            isApiCall={isApiCall}
            hasMore={searchQuery.trim() ? hasMore : false}
            onEndReached={searchQuery.trim() ? loadMore : undefined}
          />
        )}
      </View>

      {showPdfViewer && pdfFilePath && (
        <CustomPdfViewer
          visible={showPdfViewer}
          filePath={pdfFilePath}
          onClose={handleClosePdfViewer}
          showShare={true}
        />
      )}

      {/* Download Modal */}
      <CustomDownloadModal
        visible={showDownloadModal}
        onRequestClose={() => {
          setShowDownloadModal(false);
          setDownloadingInvoices(prev => ({
            ...prev,
            [downloadingInvoiceId]: false,
          }));
        }}
        title="Downloading Invoice"
        subtitle={`Preparing invoice for download`}
        progressText="Processing..."
        footerText="Your PDF will be ready shortly"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: Colors.pageBackground,
  },
  contentContainer: {
    flex: 1,
    marginTop: 0,
  },
  scrollContent: {
    padding: 10,
  },
});

export default SakshamStockReceipt;
