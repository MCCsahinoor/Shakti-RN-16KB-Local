import {StyleSheet, View} from 'react-native';
import {Colors} from '../../../theme/theme';
import CustomPageHeader from '../../../components/Header/CustomPageHeader';
import {useDispatch, useSelector} from 'react-redux';
import CustomFilters, {IFilterItem} from '../../../components/CustomFilters';
import {AppDispatch, RootState} from '../../../store';
import {setFilter, toggleFilter} from '../../../store/reducers/filterSlice';
import CustomButton from '../../../components/AllInputs/CustomButtons';
import CustomDateRangePicker from '../../../components/AllInputs/CustomDateRangePicker';
import CustomDropdown from '../../../components/AllInputs/CustomDropdown';
import {useCallback, useState} from 'react';
import moment from 'moment';
import React from 'react';
import {useFocusEffect} from '@react-navigation/native';
import {BillToAgainstUseCase} from '../../../../domain/useCases/ReconciliationSuite/BillToAgainstUseCase';
import {ReconciliationSuiteRepository} from '../../../../infrastructure/repositories/ReconciliationSuite/ReconciliationSuiteRepository';
import {DealerReconRetailerListUseCase} from '../../../../domain/useCases/ReconciliationSuite/DealerReconRetailerListUseCase';
import {
  IGetBillToAgainstParams,
  IGetDealerStatementParams,
} from '../../../../domain/repositories/IReconciliationSuiteRepository';
import {
  DealerReconRetailerListResponse,
  DealerReconRetailerItem,
} from '../../../../domain/entities/ReconciliationSuite/DealerReconRetailerListResponse.entities';
import {
  BillToAgainstResponse,
  BillToAgainstItem,
} from '../../../../domain/entities/ReconciliationSuite/BillToAgainstResponse.entities';
import {DealerStatementUseCase} from '../../../../domain/useCases/ReconciliationSuite/DealerStatementUseCase';
import RNFS from 'react-native-fs';
import {CommonToastModel} from '../../../utils/ToastMessageModel';
import CustomPdfViewer from '../../../components/CustomPdfViewer';
import CustomDownloadModal from '../../../components/CustomDownloadModal';

const AccountReconciliation = ({navigation}: {navigation: any}) => {
  const dispatch = useDispatch<AppDispatch>();
  const {isOpen} = useSelector((state: RootState) => state.filter);
  const [retailerList, setRetailerList] = useState<DealerReconRetailerItem[]>(
    [],
  );
  const [selectedRetailer, setSelectedRetailer] =
    useState<DealerReconRetailerItem | null>(null);
  const [billToList, setBillToList] = useState<BillToAgainstItem[]>([]);
  const [selectedBillTo, setSelectedBillTo] =
    useState<BillToAgainstItem | null>(null);
  const [isRetailerLoading, setIsRetailerLoading] = useState(false);
  const [isBillToLoading, setIsBillToLoading] = useState(false);
  const [fromDate, setFromDate] = useState(moment().format('DD-MM-YYYY'));
  const [toDate, setToDate] = useState(moment().format('DD-MM-YYYY'));
  const [dateRangeVisible, setDateRangeVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showPdfViewer, setShowPdfViewer] = useState(false);
  const [pdfFilePath, setPdfFilePath] = useState<string | null>(null);
  const [showDownloadModal, setShowDownloadModal] = useState(false);
  const reconciliationSuiteRepository = new ReconciliationSuiteRepository();
  const dealerReconRetailerListUseCase = new DealerReconRetailerListUseCase(
    reconciliationSuiteRepository,
  );
  const billToAgainstUseCase = new BillToAgainstUseCase(
    reconciliationSuiteRepository,
  );
  const dealerStatementUseCase = new DealerStatementUseCase(
    reconciliationSuiteRepository,
  );

  useFocusEffect(
    useCallback(() => {
      getRetailerList();
      dispatch(setFilter({isOpen: true}));
      setFromDate(moment().format('DD-MM-YYYY'));
      setToDate(moment().format('DD-MM-YYYY'));
      return () => {
        setRetailerList([]);
        setBillToList([]);
        setSelectedRetailer(null);
        setSelectedBillTo(null);
        setFromDate(moment().format('DD-MM-YYYY'));
        setToDate(moment().format('DD-MM-YYYY'));
        setDateRangeVisible(false);
      };
    }, []),
  );

  const getRetailerList = async () => {
    try {
      setIsRetailerLoading(true);
      const response: DealerReconRetailerListResponse =
        await dealerReconRetailerListUseCase.execute();
      setRetailerList(response.Dealers || []);
      setSelectedRetailer(response.Dealers[0] || null);
      getBillToList(response.Dealers[0]?.dealer_code || '');
      setIsRetailerLoading(false);
    } catch (error) {
      setIsRetailerLoading(false);
    } finally {
      setIsRetailerLoading(false);
    }
  };

  const getBillToList = async (dealer_code: string) => {
    try {
      setIsBillToLoading(true);
      const params: IGetBillToAgainstParams = {
        dealer_code: dealer_code,
      };
      const response: BillToAgainstResponse =
        await billToAgainstUseCase.execute(params);
      setBillToList(response.BillToList || []);
      setSelectedBillTo(response.BillToList[0] || null);
      setIsBillToLoading(false);
    } catch (error) {
      setIsBillToLoading(false);
      setBillToList([]);
      setSelectedBillTo(null);
    } finally {
      setIsBillToLoading(false);
    }
  };

  const getDealerStatement = async () => {
    // Validate required fields
    if (!selectedRetailer) {
      CommonToastModel('error', 'Please select a retailer', 3000);
      return;
    }
    if (!selectedBillTo) {
      CommonToastModel('error', 'Please select a bill to', 3000);
      return;
    }
    if (!fromDate || !toDate) {
      CommonToastModel('error', 'Please select date range', 3000);
      return;
    }
    try {
      setIsLoading(true);
      setShowDownloadModal(true);
      const params: IGetDealerStatementParams = {
        dealer_code: selectedRetailer?.dealer_code || '',
        bill_to: selectedBillTo?.bill_to || '',
        from_date: moment(fromDate, 'DD-MM-YYYY').format('YYYY-MM-DD'),
        to_date: moment(toDate, 'DD-MM-YYYY').format('YYYY-MM-DD'),
      };
      const response: any = await dealerStatementUseCase.execute(params);
      // Check if response has data with PDF URL
      if (response?.data && response.statusCode === 200) {
        const pdfUrl = response.data;
        await downloadAndOpenPdf(pdfUrl);
      } else {
        CommonToastModel('error', 'Failed to generate report', 3000);
      }
      setIsLoading(false);
      setShowDownloadModal(false);
    } catch (error) {
      console.log('Error in getDealerStatement:', error);
      CommonToastModel('error', 'Failed to generate report', 3000);
      setIsLoading(false);
      setShowDownloadModal(false);
    } finally {
      setIsLoading(false);
      setShowDownloadModal(false);
    }
  };

  const downloadAndOpenPdf = async (url: string) => {
    if (!url) {
      CommonToastModel('error', 'Invalid PDF URL', 3000);
      setShowDownloadModal(false);
      return;
    }

    console.log('Downloading PDF from:', url);
    const fileName = url.substring(url.lastIndexOf('/') + 1);
    const downloadPath = `${RNFS.DocumentDirectoryPath}/${fileName}`;

    try {
      const download = RNFS.downloadFile({
        fromUrl: url,
        toFile: downloadPath,
      });

      const response = await download.promise;
      console.log('Download complete, status:', response.statusCode);

      if (response.statusCode === 200) {
        // Check if file exists and has content
        const exists = await RNFS.exists(downloadPath);
        if (exists) {
          const stat = await RNFS.stat(downloadPath);
          if (stat.size && stat.size > 0) {
            setPdfFilePath(downloadPath);
            setShowPdfViewer(true);
            CommonToastModel('success', 'Report downloaded successfully', 3000);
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
      CommonToastModel('error', 'Failed to download report', 3000);
    } finally {
      setShowDownloadModal(false);
    }
  };

  const handleClosePdfViewer = () => {
    setShowPdfViewer(false);
    setPdfFilePath(null);
  };

  const onSelectDateRange = (from: string, to: string) => {
    setFromDate(from);
    setToDate(to);
  };

  const handleReset = () => {
    setSelectedRetailer(null);
    setSelectedBillTo(null);
    setFromDate(moment().format('DD-MM-YYYY'));
    setToDate(moment().format('DD-MM-YYYY'));
  };

  const filterItems: IFilterItem[] = [
    {
      id: 'Retailer',
      width: 'full',
      component: (
        <CustomDropdown
          label="Retailer"
          dataList={retailerList.map(item => ({
            dealer_code: item.dealer_code,
            dealer_name: item.dealer_name,
          }))}
          selectedValue={
            selectedRetailer
              ? {
                  dealer_code: selectedRetailer.dealer_code,
                  dealer_name: selectedRetailer.dealer_name,
                }
              : null
          }
          setSelectedValue={value => {
            if (!value) {
              setSelectedRetailer(null);
              return;
            }
            const found = retailerList.find(
              item => item.dealer_code === value.dealer_code,
            );
            setSelectedRetailer(found || null);
            getBillToList(found?.dealer_code || '');
          }}
          lovValue={'dealer_name'}
          requiredStar={true}
          showLoaderContent={isRetailerLoading}
          readOnly={isRetailerLoading}
        />
      ),
    },
    {
      id: 'Bill To',
      width: 'full',
      component: (
        <CustomDropdown
          label="Bill To"
          dataList={billToList.map(item => ({
            bill_to: item.bill_to,
          }))}
          selectedValue={
            selectedBillTo
              ? {
                  bill_to: selectedBillTo.bill_to,
                }
              : null
          }
          setSelectedValue={value => {
            if (!value) {
              setSelectedBillTo(null);
              return;
            }
            const found = billToList.find(
              item => item.bill_to === value.bill_to,
            );
            setSelectedBillTo(found || null);
          }}
          lovValue={'bill_to'}
          requiredStar={true}
          showLoaderContent={isBillToLoading || isRetailerLoading}
          readOnly={isBillToLoading || isRetailerLoading}
        />
      ),
    },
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
          minDate={moment().subtract(5, 'year').format('DD-MM-YYYY')}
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
        title={isLoading ? 'Downloading...' : 'Download Report'}
        onPress={getDealerStatement}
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
        iconName="download"
        iconFamily="FontAwesome5"
        iconPosition="left"
      />
    </>
  );

  // Show PDF viewer if PDF is available
  if (showPdfViewer && pdfFilePath) {
    return (
      <CustomPdfViewer
        visible={showPdfViewer}
        filePath={pdfFilePath}
        onClose={handleClosePdfViewer}
        showShare={true}
      />
    );
  }

  return (
    <View style={styles.mainContainer}>
      <CustomPageHeader
        navigation={navigation}
        headerTitle={'Account Reconciliation'}
        borderRadius={10}
      />
      <CustomFilters
        filterItems={filterItems}
        actionButtons={actionButtons}
        showLocalSearch={false}
        isOpen={isOpen}
        onToggle={() => dispatch(toggleFilter())}
        title="Search Filters"
      />

      {/* Download Modal */}
      <CustomDownloadModal
        visible={showDownloadModal}
        onRequestClose={() => setShowDownloadModal(false)}
        title="Downloading Report"
        subtitle="Please wait while we prepare your report"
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
});

export default AccountReconciliation;
