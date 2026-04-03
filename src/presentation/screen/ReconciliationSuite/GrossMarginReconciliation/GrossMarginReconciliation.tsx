import { StyleSheet, View, Text, ScrollView, Dimensions } from 'react-native';
import { Colors, Fonts } from '../../../theme/theme';
import CustomPageHeader from '../../../components/Header/CustomPageHeader';
import { useDispatch, useSelector } from 'react-redux';
import CustomFilters, { IFilterItem } from '../../../components/CustomFilters';
import { AppDispatch, RootState } from '../../../store';
import { setFilter, toggleFilter } from '../../../store/reducers/filterSlice';
import CustomButton from '../../../components/AllInputs/CustomButtons';
import CustomDropdown from '../../../components/AllInputs/CustomDropdown';
import { useCallback, useState } from 'react';
import moment from 'moment';
import React from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { BillToAgainstUseCase } from '../../../../domain/useCases/ReconciliationSuite/BillToAgainstUseCase';
import { ReconciliationSuiteRepository } from '../../../../infrastructure/repositories/ReconciliationSuite/ReconciliationSuiteRepository';
import { DealerReconRetailerListUseCase } from '../../../../domain/useCases/ReconciliationSuite/DealerReconRetailerListUseCase';
import {
  IGetBillToAgainstParams,
  IGetDealerGrossReconStatementdataParams,
  IGetDealerGrossReconStatementPDFParams,
} from '../../../../domain/repositories/IReconciliationSuiteRepository';
import {
  DealerReconRetailerListResponse,
  DealerReconRetailerItem,
} from '../../../../domain/entities/ReconciliationSuite/DealerReconRetailerListResponse.entities';
import {
  BillToAgainstResponse,
  BillToAgainstItem,
} from '../../../../domain/entities/ReconciliationSuite/BillToAgainstResponse.entities';
import {
  DealerGrossReconStatementDataResponse,
  DealerGrossReconStatementItem,
} from '../../../../domain/entities/ReconciliationSuite/DealerGrossReconStatementDataResponse.entities';
import RNFS from 'react-native-fs';
import { CommonToastModel } from '../../../utils/ToastMessageModel';
import CustomPdfViewer from '../../../components/CustomPdfViewer';
import CustomDownloadModal from '../../../components/CustomDownloadModal';
import CustomMonthYearPicker from '../../../components/AllInputs/CustomMonthYearPicker';
import { AuthRepository } from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import { GetUserDetailsUseCase } from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import { DealerGrossReconDetailsUseCase } from '../../../../domain/useCases/ReconciliationSuite/DealerGrossReconDetailsUseCase';
import { DealerGrossReconStatementUseCase } from '../../../../domain/useCases/ReconciliationSuite/DealerGrossReconStatementUseCase';
import CustomFabButton from '../../../components/AllInputs/CustomFabButton';
import GrossMarginReconciliationTable from '../Components/GrossMarginReconciliation/GrossMarginReconciliationTable';
import GrossMarginReconciliationShimmer from '../Components/GrossMarginReconciliation/GrossMarginReconciliationShimmer';
import NoDataFound from '../../../components/NoDataFound';

const GrossMarginReconciliation = ({ navigation }: { navigation: any }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { isOpen } = useSelector((state: RootState) => state.filter);
  const [retailerList, setRetailerList] = useState<DealerReconRetailerItem[]>(
    [],
  );
  const [selectedRetailer, setSelectedRetailer] =
    useState<DealerReconRetailerItem | null>(null);
  const [selectedBillTo, setSelectedBillTo] =
    useState<BillToAgainstItem | null>(null);
  const [isRetailerLoading, setIsRetailerLoading] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showPdfViewer, setShowPdfViewer] = useState(false);
  const [pdfFilePath, setPdfFilePath] = useState<string | null>(null);
  const [showDownloadModal, setShowDownloadModal] = useState(false);
  const [reconciliationData, setReconciliationData] =
    useState<DealerGrossReconStatementItem | null>(null);
  const [hasSearched, setHasSearched] = useState(false);
  const reconciliationSuiteRepository = new ReconciliationSuiteRepository();
  const dealerReconRetailerListUseCase = new DealerReconRetailerListUseCase(
    reconciliationSuiteRepository,
  );
  const billToAgainstUseCase = new BillToAgainstUseCase(
    reconciliationSuiteRepository,
  );
  const dealerGrossReconDetailsUseCase = new DealerGrossReconDetailsUseCase(
    reconciliationSuiteRepository,
  );
  const dealerGrossReconStatementUseCase = new DealerGrossReconStatementUseCase(
    reconciliationSuiteRepository,
  );
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const [selectedDate, setSelectedDate] = useState(new Date());

  useFocusEffect(
    useCallback(() => {
      getRetailerList();
      getBillToList();
      dispatch(setFilter({ isOpen: true }));
      return () => {
        setRetailerList([]);
        setSelectedRetailer(null);
        setHasSearched(false);
        setReconciliationData(null);
        setSelectedDate(new Date());
        setSelectedBillTo(null);
        setShowDownloadModal(false);
        setShowPdfViewer(false);
        setPdfFilePath(null);
        setIsLoading(false);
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
      setIsRetailerLoading(false);
    } catch (error) {
      setIsRetailerLoading(false);
    } finally {
      setIsRetailerLoading(false);
    }
  };

  const getBillToList = async () => {
    try {
      const userDetails = getUserDetailsUseCase.execute();
      if (!userDetails) return;
      const params: IGetBillToAgainstParams = {
        dealer_code: userDetails.default_dlr_code,
      };
      const response: BillToAgainstResponse =
        await billToAgainstUseCase.execute(params);
      setSelectedBillTo(response.BillToList[0] || null);
    } catch (error) {
      setSelectedBillTo(null);
    }
  };

  const getDealerGrossReconStatement = async () => {
    // Validate required fields
    if (!selectedRetailer) {
      CommonToastModel('error', 'Please select a retailer', 3000);
      return;
    }
    if (!selectedDate) {
      CommonToastModel('error', 'Please select a month and year', 3000);
      return;
    }

    try {
      setShowDownloadModal(true);
      const params: IGetDealerGrossReconStatementPDFParams = {
        dealer_code: selectedRetailer?.dealer_code || 'All',
        bill_to: selectedBillTo?.bill_to || 'All',
        month: moment(selectedDate).format('MM'),
        year: moment(selectedDate).format('YYYY'),
      };
      const response: any = await dealerGrossReconStatementUseCase.execute(
        params,
      );
      // Check if response has data with PDF URL
      if (response?.data && response.statusCode === 200) {
        const pdfUrl = response.data;
        await downloadAndOpenPdf(pdfUrl);
      } else {
        CommonToastModel('error', 'Failed to generate report', 3000);
      }
      setShowDownloadModal(false);
    } catch (error) {
      console.log('Error in getDealerStatement:', error);
      CommonToastModel('error', 'Failed to generate report', 3000);
      setShowDownloadModal(false);
    } finally {
      setShowDownloadModal(false);
    }
  };

  const getDealerGrossReconStatementDetails = async () => {
    // Validate required fields
    if (!selectedRetailer) {
      CommonToastModel('error', 'Please select a retailer', 3000);
      return;
    }
    if (!selectedDate) {
      CommonToastModel('error', 'Please select a month and year', 3000);
      return;
    }

    try {
      setIsLoading(true);
      setHasSearched(true);
      const params: IGetDealerGrossReconStatementdataParams = {
        dealer_code: selectedRetailer?.dealer_code || 'All',
        bill_to: selectedBillTo?.bill_to || 'All',
        month: moment(selectedDate).format('MM'),
        year: moment(selectedDate).format('YYYY'),
      };
      const response: DealerGrossReconStatementDataResponse =
        await dealerGrossReconDetailsUseCase.execute(params);
      if (response.Statements && response.Statements.length > 0) {
        setReconciliationData(response.Statements[0]);
      } else {
        setReconciliationData(null);
      }
    } catch (error) {
      console.log('Error in getDealerGrossReconStatementData:', error);
      setReconciliationData(null);
    } finally {
      setIsLoading(false);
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

  const handleClosePdfViewer = async () => {
    setShowPdfViewer(false);
    setPdfFilePath(null);
  };

  const handleReset = () => {
    setSelectedRetailer(null);
    setSelectedBillTo(null);
    setSelectedDate(new Date());
    setReconciliationData(null);
    setHasSearched(false);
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
        title={'Search'}
        onPress={getDealerGrossReconStatementDetails}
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
        headerTitle={'Gross Margin Reconciliation'}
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

      {!isLoading && reconciliationData && (
        <ScrollView
          style={styles.dataContainer}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryTitle}>
              Gross Margin Reconciliation Statement
            </Text>
            <Text style={styles.summarySubtitle}>
              {selectedRetailer?.dealer_name} •{' '}
              {moment(selectedDate).format('MMMM YYYY')}
            </Text>
          </View>
          <GrossMarginReconciliationTable
            reconciliationData={reconciliationData}
          />
        </ScrollView>
      )}

      {isLoading && <GrossMarginReconciliationShimmer />}
      {!isLoading && hasSearched && !reconciliationData && (
        <NoDataFound isApiCall={hasSearched} content="No Data Found" />
      )}

      <CustomFabButton
        name="download"
        onPress={getDealerGrossReconStatement}
        disabled={isLoading}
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
  gradientHeader: {
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    elevation: 8,
    shadowColor: Colors.dark_black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
  },
  dataContainer: {
    flex: 1,
  },
  scrollContent: {
    padding: 8,
    paddingBottom: 80,
  },
  summaryCard: {
    backgroundColor: Colors.full_white,
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
    elevation: 4,
    shadowColor: Colors.dark_black,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    borderLeftWidth: 6,
    borderLeftColor: Colors.GreenColor,
  },
  summaryTitle: {
    fontSize: 14,
    fontFamily: Fonts.PoppinsSemiBold,
    color: Colors.primary_shades_bg_5,
    marginBottom: 1,
  },
  summarySubtitle: {
    fontSize: 12,
    fontFamily: Fonts.PoppinsRegular,
    color: Colors.textColor,
    opacity: 0.7,
  },
});

export default GrossMarginReconciliation;
