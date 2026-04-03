import React, {useCallback, useState} from 'react';
import {View, StyleSheet} from 'react-native';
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
import {GetUserDetailsUseCase} from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import {AuthRepository} from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import {CommonToastModel} from '../../../utils/ToastMessageModel';
import RNFS from 'react-native-fs';
import CustomPdfViewer from '../../../components/CustomPdfViewer';
import {ReconciliationSuiteRepository} from '../../../../infrastructure/repositories/ReconciliationSuite/ReconciliationSuiteRepository';
import {DealerSchemeReconStatementUseCase} from '../../../../domain/useCases/ReconciliationSuite/DealerSchemeReconStatementUseCase';
import CustomButton from '../../../components/AllInputs/CustomButtons';
import {IGetDealerSchemeReconStatementPDFParams} from '../../../../domain/repositories/IReconciliationSuiteRepository';
import moment from 'moment';
import CustomDownloadModal from '../../../components/CustomDownloadModal';
import {DealerReconRetailerListUseCase} from '../../../../domain/useCases/ReconciliationSuite/DealerReconRetailerListUseCase';
import {
  DealerReconRetailerItem,
  DealerReconRetailerListResponse,
} from '../../../../domain/entities/ReconciliationSuite/DealerReconRetailerListResponse.entities';
import CustomDropdown from '../../../components/AllInputs/CustomDropdown';

const SchemeReconciliation = ({navigation}: {navigation: any}) => {
  const dispatch = useDispatch<AppDispatch>();
  const {isOpen} = useSelector((state: RootState) => state.filter);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [isLoading, setIsLoading] = useState(false);
  const [showPdfViewer, setShowPdfViewer] = useState(false);
  const [pdfFilePath, setPdfFilePath] = useState<string | null>(null);
  const [showDownloadModal, setShowDownloadModal] = useState(false);
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const reconciliationSuiteRepository = new ReconciliationSuiteRepository();
  const dealerSchemeReconStatementUseCase =
    new DealerSchemeReconStatementUseCase(reconciliationSuiteRepository);
  const dealerReconRetailerListUseCase = new DealerReconRetailerListUseCase(
    reconciliationSuiteRepository,
  );
  const [retailerList, setRetailerList] = useState<DealerReconRetailerItem[]>(
    [],
  );
  const [selectedRetailer, setSelectedRetailer] =
    useState<DealerReconRetailerItem | null>(null);
  const [isRetailerLoading, setIsRetailerLoading] = useState(false);
  const [periodTypeList, setPeriodTypeList] = useState<any[]>([]);
  const [selectedPeriodType, setSelectedPeriodType] = useState<any | null>(
    null,
  );

  useFocusEffect(
    useCallback(() => {
      dispatch(setFilter({isOpen: true}));
      setPeriodTypeList([
        {type_code: 'MTD', type_name: 'MTD'},
        {type_code: 'YTD', type_name: 'YTD'},
      ]);
      getRetailerList();
      return () => {
        setShowPdfViewer(false);
        setPdfFilePath(null);
        setShowDownloadModal(false);
        setIsLoading(false);
        setSelectedDate(new Date());
        setSelectedRetailer(null);
        setSelectedPeriodType(null);
      };
    }, []),
  );

  const handleClosePdfViewer = () => {
    setShowPdfViewer(false);
    setPdfFilePath(null);
  };

  const handleReset = () => {
    setSelectedDate(new Date());
    setSelectedRetailer(null);
    setSelectedPeriodType(null);
  };

  const getRetailerList = async () => {
    try {
      setIsRetailerLoading(true);
      const response: DealerReconRetailerListResponse =
        await dealerReconRetailerListUseCase.execute();
      setRetailerList(response.Dealers || []);
      setSelectedRetailer(response.Dealers[0] || null);
      setIsRetailerLoading(false);
    } catch (error) {
      setIsRetailerLoading(false);
    } finally {
      setIsRetailerLoading(false);
    }
  };

  const getDealerSchemeReconStatement = async () => {
    try {
      if (!selectedRetailer) {
        CommonToastModel('error', 'Please select a retailer', 3000);
        return;
      }
      if (!selectedPeriodType) {
        CommonToastModel('error', 'Please select a period', 3000);
        return;
      }
      setIsLoading(true);
      setShowDownloadModal(true);
      const userDetails = getUserDetailsUseCase.execute();
      if (!userDetails) {
        setIsLoading(false);
        setShowDownloadModal(false);
        return;
      }
      const params: IGetDealerSchemeReconStatementPDFParams = {
        dealer_code: userDetails.default_dlr_code,
        bill_to: 'ALL',
        retailer_code: selectedRetailer?.dealer_code || '',
        month: moment(selectedDate).format('MM'),
        year: moment(selectedDate).format('YYYY'),
        type: selectedPeriodType?.type_code || '',
      };
      console.log('params', params);
      const res = await dealerSchemeReconStatementUseCase.execute(params);
      if (res?.data && res.statusCode === 200) {
        const pdfUrl = res.data;
        await downloadAndOpenPdf(pdfUrl);
      } else {
        CommonToastModel('error', 'Failed to generate report', 3000);
      }
      setIsLoading(false);
      setShowDownloadModal(false);
    } catch (error) {
      console.log('Error fetching dealer statement:', error);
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
          }}
          lovValue={'dealer_name'}
          requiredStar={true}
          showLoaderContent={isRetailerLoading}
          readOnly={isRetailerLoading}
        />
      ),
    },
    {
      id: 'Period',
      width: 'full',
      component: (
        <CustomDropdown
          label="Period"
          dataList={periodTypeList.map(item => ({
            type_code: item.type_code,
            type_name: item.type_name,
          }))}
          selectedValue={
            selectedPeriodType
              ? {
                  type_code: selectedPeriodType.type_code,
                  type_name: selectedPeriodType.type_name,
                }
              : null
          }
          setSelectedValue={value => {
            if (!value) {
              setSelectedPeriodType(null);
              return;
            }
            const found = periodTypeList.find(
              item => item.type_code === value.type_code,
            );
            setSelectedPeriodType(found || null);
          }}
          lovValue={'type_name'}
          requiredStar={true}
        />
      ),
    },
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
        onPress={() => getDealerSchemeReconStatement()}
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
        headerTitle={'Scheme Reconciliation'}
        borderRadius={10}
      />
      <CustomFilters
        filterItems={filterItems}
        isOpen={isOpen}
        onToggle={() => dispatch(toggleFilter())}
        title="Search Filters"
        actionButtons={actionButtons}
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

export default SchemeReconciliation;
