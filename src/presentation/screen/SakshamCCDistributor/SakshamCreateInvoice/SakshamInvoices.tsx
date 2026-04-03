import React, { useCallback, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import CustomDateRangePicker from '../../../components/AllInputs/CustomDateRangePicker';
import CustomFilters, { IFilterItem } from '../../../components/CustomFilters';
import { RootState } from '../../../store/rootReducer';
import { useDispatch, useSelector } from 'react-redux';
import moment from 'moment';
import { AppDispatch } from '../../../store';
import { setFilter, toggleFilter } from '../../../store/reducers/filterSlice';
import CustomPageHeader from '../../../components/Header/CustomPageHeader';
import CustomButton from '../../../components/AllInputs/CustomButtons';
import { Colors } from '../../../theme/theme';
import { AuthRepository } from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import { GetUserDetailsUseCase } from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import { useFocusEffect } from '@react-navigation/native';
import { SakshamInvoiceHistoryRepository } from '../../../../infrastructure/repositories/SakshamCCDistributor/SakshamInvoiceHistoryRepository';
import { IGenerateInvoiceReportVr1Params } from '../../../../domain/repositories/ISakshamInvoiceHistoryRepository';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import CustomFlatList from '../../../components/CustomFlatList';
import { useSearchAndLoadMore } from '../../../hooks/useSearchAndLoadMore';
import { GenerateInvoiceReportVr1UseCase } from '../../../../domain/useCases/SakshamCCDistributor/GenerateInvoiceReportVr1UseCase';
import { CommonToastModel } from '../../../utils/ToastMessageModel';
import RNFS from 'react-native-fs';
import CustomPdfViewer from '../../../components/CustomPdfViewer';
import CustomDownloadModal from '../../../components/CustomDownloadModal';
import DealerSectionHeader from '../Components/SakshamInvoiceHistory/DealerSectionHeader';
import InvoiceListShimmer from '../Components/SakshamCreateInvoice/InvoiceListShimmer';
import { COMMON_APP_ROUTE_NAME } from '../../../routes/CommonAppRoutes';
import { groupBy } from '../../../utils/groupBy';
import { SakshamCreateInvoiceRepository } from '../../../../infrastructure/repositories/SakshamCCDistributor/SakshamCreateInvoiceRepository';
import { InvoiceGetListUseCase } from '../../../../domain/useCases/SakshamCCDistributor/InvoiceGetListUseCase';
import InvoiceListItemComponent from '../Components/SakshamCreateInvoice/InvoiceListItemComponent';
import CustomFooter from '../../../components/CustomFooter';
import { IInvoiceGetListParams } from '../../../../domain/repositories/ISakshamCreateInvoiceRepository';
import { InvoiceListItem } from '../../../../domain/entities/SakshamCCDistributor/InvoiceListResponse.entities';

const SakshamInvoices = ({ navigation }: { navigation: any }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { isOpen } = useSelector((state: RootState) => state.filter);
  const [isLoading, setIsLoading] = useState(false);
  const [fromDate, setFromDate] = useState(
    moment().subtract(7, 'd').format('DD-MM-YYYY'),
  );
  const [toDate, setToDate] = useState(moment().format('DD-MM-YYYY'));
  const [dateRangeVisible, setDateRangeVisible] = useState(false);
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const sakshamInvoiceHistoryRepository = new SakshamInvoiceHistoryRepository();
  const generateInvoiceReportVr1UseCase = new GenerateInvoiceReportVr1UseCase(
    sakshamInvoiceHistoryRepository,
  );
  const sakshamCreateInvoiceRepository = new SakshamCreateInvoiceRepository();
  const invoiceGetListUseCase = new InvoiceGetListUseCase(
    sakshamCreateInvoiceRepository,
  );

  const [invoiceList, setInvoiceList] = useState<any>({});
  const [groupedInvoiceList, setGroupedInvoiceList] = useState<any[]>([]);
  const [isApiCall, setIsApiCall] = useState(false);
  const [downloadingInvoices, setDownloadingInvoices] = useState<{
    [key: string]: boolean;
  }>({});
  const [showPdfViewer, setShowPdfViewer] = useState(false);
  const [pdfFilePath, setPdfFilePath] = useState<string | null>(null);
  const [showDownloadModal, setShowDownloadModal] = useState(false);
  const [downloadingInvoiceId, setDownloadingInvoiceId] = useState<string>('');

  // Create a flattened array for search functionality
  const flattenedInvoiceData = React.useMemo(() => {
    const flattened = [];
    for (const item of groupedInvoiceList) {
      const { dealerKey, invoiceData } = item;
      for (const invoice of invoiceData) {
        flattened.push({
          dealerKey,
          invoice,
          searchText:
            `${dealerKey} ${invoice.InvoiceDisplayId} ${invoice.InvoiceDate}`.toLowerCase(),
        });
      }
    }
    return flattened;
  }, [groupedInvoiceList]);

  const {
    loadMoreData,
    hasMore,
    loadMore,
    resetLoadMore,
    searchQuery,
    setSearchQuery,
    resetSearch,
  } = useSearchAndLoadMore(flattenedInvoiceData, ['searchText'], {
    itemsPerPage: 10,
    initialPage: 1,
    onlyLoadMore: false,
  });

  // Group the filtered data back by dealer
  const groupedFilteredData = React.useMemo(() => {
    // If no search query, return original grouped data
    if (!searchQuery.trim()) {
      return groupedInvoiceList;
    }

    const grouped: { [key: string]: any[] } = {};
    for (const item of loadMoreData) {
      const { dealerKey, invoice } = item;
      if (!grouped[dealerKey]) {
        grouped[dealerKey] = [];
      }
      grouped[dealerKey].push(invoice);
    }
    return Object.entries(grouped).map(([dealerKey, invoiceData]) => ({
      dealerKey,
      invoiceData,
    }));
  }, [loadMoreData, searchQuery, groupedInvoiceList]);

  useFocusEffect(
    useCallback(() => {
      dispatch(setFilter({ isOpen: true }));
      return () => {
        setIsApiCall(false);
        setGroupedInvoiceList([]);
        resetLoadMore();
        resetSearch();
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
        setInvoiceList({});
        setGroupedInvoiceList([]);
        resetSearch();
        setFromDate(moment().subtract(7, 'd').format('DD-MM-YYYY'));
        setToDate(moment().format('DD-MM-YYYY'));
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
    setInvoiceList({});
    setGroupedInvoiceList([]);
    resetSearch();
    setIsLoading(false);
    setIsApiCall(false);
  };

  const handleSearch = () => {
    GetInvoiceHistory();
  };

  const handleLocalSearch = (value: string) => {
    setSearchQuery(value);
    resetLoadMore();
  };

  const GetInvoiceHistory = async () => {
    try {
      setIsLoading(true);
      setIsApiCall(true);
      const userDetails = getUserDetailsUseCase.execute();
      if (!userDetails) {
        setIsLoading(false);
        return;
      }
      let credentials: IInvoiceGetListParams = {
        dist_code: userDetails.default_dlr_code,
        fdate: moment(fromDate, 'DD-MM-YYYY').format('DD/MM/YYYY'),
        tdate: moment(toDate, 'DD-MM-YYYY').format('DD/MM/YYYY'),
      };
      const res = await invoiceGetListUseCase.execute(credentials);
      if (!res) {
        setInvoiceList({});
        setGroupedInvoiceList([]);
        return;
      }
      if (res && res.InvoiceList && res.InvoiceList.length > 0) {
        // Group the data by dealer name
        const groupedData = groupBy(res.InvoiceList, 'DealerName');
        setInvoiceList(groupedData);

        // Convert grouped object to array for flat list
        const groupedArray = Object.entries(groupedData).map(
          ([dealerKey, invoiceData]) => ({
            dealerKey,
            invoiceData,
          }),
        );
        setGroupedInvoiceList(groupedArray);
        resetSearch();
      } else {
        setInvoiceList({});
        setGroupedInvoiceList([]);
        resetSearch();
      }
    } catch (error) {
      console.log('Error fetching invoice history:', error);
      setInvoiceList({});
      setGroupedInvoiceList([]);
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

  const renderInvoiceItem = ({ item }: { item: any }) => {
    const { dealerKey, invoiceData } = item;

    return (
      <View style={styles.dealerSection}>
        <DealerSectionHeader dealerKey={dealerKey} />
        {invoiceData.map((invoice: any, index: number) => (
          <InvoiceListItemComponent
            key={`${invoice.InvoiceId}-${index}`}
            invoice={invoice}
            index={index}
            isDownloading={downloadingInvoices[invoice.InvoiceId] || false}
            onDownload={getInvoiceLink}
            onPress={() => goToInvoiceDetails(invoice)}
          />
        ))}
      </View>
    );
  };

  const goToInvoiceDetails = (invoice: InvoiceListItem) => {
    if (invoice.ConfirmedYN !== 'Y') {
      navigation.navigate('MainStack', {
        screen: COMMON_APP_ROUTE_NAME.SakshamInvoiceDetails,
        params: {
          invoice: invoice,
        },
      });
    }
  };

  const goToInvoiceCategories = () => {
    navigation.navigate('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.SakshamInvoiceCategories,
      params: {
        unservicedInvoice: true,
      },
    });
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
        fontSize={12}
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
        fontSize={12}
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
        headerTitle={'Invoice List'}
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
          <View style={{ marginHorizontal: 10, marginTop: 10 }}>
            <CustomShimmerEffect
              count={1}
              height={120}
              borderRadius={12}
              customComponent={<InvoiceListShimmer />}
            />
          </View>
        ) : (
          <CustomFlatList
            data={groupedFilteredData}
            renderItem={renderInvoiceItem}
            keyExtractor={(item, idx) => item.dealerKey || idx.toString()}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            showShimmer={true}
            shimmerComponent={<InvoiceListShimmer />}
            shimmerCount={1}
            shimmerHeight={350}
            shimmerBorderRadius={12}
            isApiCall={isApiCall}
            hasMore={searchQuery.trim() ? hasMore : false}
            onEndReached={searchQuery.trim() ? loadMore : undefined}
          />
        )}
      </View>
      <CustomFooter
        onPress={() => {
          goToInvoiceCategories();
        }}
        title="CREATE INVOICE"
      />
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
  dealerSection: {
    marginBottom: 20,
  },
});

export default SakshamInvoices;
