import React, {useCallback, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  Alert,
  TouchableOpacity,
} from 'react-native';
import {Colors} from '../../../theme/theme';
import CustomFilters, {IFilterItem} from '../../../components/CustomFilters';
import CustomPageHeader from '../../../components/Header/CustomPageHeader';
import {useSelector} from 'react-redux';
import {AppDispatch} from '../../../store';
import {RootState} from '../../../store/rootReducer';
import {useDispatch} from 'react-redux';
import {setFilter, toggleFilter} from '../../../store/reducers/filterSlice';
import {useFocusEffect} from '@react-navigation/native';
import CustomDropdown from '../../../components/AllInputs/CustomDropdown';
import CustomDateRangePicker from '../../../components/AllInputs/CustomDateRangePicker';
import CustomButton from '../../../components/AllInputs/CustomButtons';
import CustomFabButton from '../../../components/AllInputs/CustomFabButton';
import moment from 'moment';
import {AccountStatementRepository} from '../../../../infrastructure/repositories/AccountsWithBerger/AccountStatementRepository';
import {AccountTypeListUseCase} from '../../../../domain/useCases/AccountsWithBerger/AccountTypeListUseCase';
import {IGetRetailerListParams} from '../../../../domain/repositories/IAccountStatementRepository';
import {GetUserDetailsUseCase} from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import {AuthRepository} from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import {IAccountTypeItem} from '../../../../domain/entities/AccountsWithBerger/AccountTypeList';
import {RetailerTypeListUseCase} from '../../../../domain/useCases/AccountsWithBerger/RetailerTypeListUseCase';
import {IRetailerTypeItem} from '../../../../domain/entities/AccountsWithBerger/RetailerTypeList';
import CustomUltraTable from '../../../components/CustomUltraTable';
import {CommonToastModel} from '../../../utils/ToastMessageModel';
import {DashboardCNDNReportUseCase} from '../../../../domain/useCases/AccountsWithBerger/DashboardCNDNReportUseCase';
import {CNDNSummaryRepository} from '../../../../infrastructure/repositories/AccountsWithBerger/CNDNSummaryRepository';
import {IGetDashboardCNDNReportParams} from '../../../../domain/repositories/ICNDNSummaryRepository';
import {CNDNTransaction} from '../../../../domain/entities/AccountsWithBerger/CNDNTransaction.entities';
import {CommonPagination} from '../../../../domain/entities/Common/CommonPagination.entities';
import {CNDNDealerInfo} from '../../../../domain/entities/AccountsWithBerger/CNDNDealerInfo.entities';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import CustomUltraTableShimmer from '../../../components/Shimmer/CustomUltraTableShimmer';
import {
  ALL_ENDPOINTS,
  ROUTE_PREFIX,
} from '../../../../infrastructure/adopter/Endpoints/endpoint';
import CustomPdfViewer from '../../../components/CustomPdfViewer';
import {downloadPdf} from '../../../utils/downloadPdf';
import {ALL_BASE_URL} from '../../../../infrastructure/adopter/BaseUrl/BaseUrl';
import {CREATE_FORMDATA} from '../../../../infrastructure/services/network/network';
import CustomDownloadModal from '../../../components/CustomDownloadModal';

const CNDNSummary = ({navigation}: any) => {
  const dispatch = useDispatch<AppDispatch>();
  const {isOpen} = useSelector((state: RootState) => state.filter);
  const windowHeight = Dimensions.get('window').height;
  const tableHeight = isOpen ? windowHeight * 0.3 : windowHeight * 0.55;
  const [isLoading, setIsLoading] = useState(true);
  const [isPaginationLoading, setIsPaginationLoading] = useState(false);
  const [isApiCall, setIsApiCall] = useState(false);
  const [isTypeLoading, setIsTypeLoading] = useState(false);
  const [isAccountLoading, setIsAccountLoading] = useState(false);
  const [fromDate, setFromDate] = useState(moment().format('DD-MM-YYYY'));
  const [toDate, setToDate] = useState(moment().format('DD-MM-YYYY'));
  const [dateRangeVisible, setDateRangeVisible] = useState(false);
  const [accountTypeList, setAccountTypeList] = useState<IAccountTypeItem[]>(
    [],
  );
  const [retailerList, setRetailerList] = useState<IRetailerTypeItem[]>([]);
  const [selectedType, setSelectedType] = useState<IAccountTypeItem | null>(
    null,
  );
  const [selectedAccount, setSelectedAccount] =
    useState<IRetailerTypeItem | null>(null);
  const [transactions, setTransactions] = useState<CNDNTransaction[]>([]);
  const [pagination, setPagination] = useState<CommonPagination[]>([]);
  const [dealerInfo, setDealerInfo] = useState<CNDNDealerInfo[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [showPdfViewer, setShowPdfViewer] = useState(false);
  const [pdfFilePath, setPdfFilePath] = useState<string | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const accountStatementRepository = new AccountStatementRepository();
  const accountTypeListUseCase = new AccountTypeListUseCase(
    accountStatementRepository,
  );
  const retailerListUseCase = new RetailerTypeListUseCase(
    accountStatementRepository,
  );
  const cndnSummaryRepository = new CNDNSummaryRepository();
  const dashboardCNDNReportUseCase = new DashboardCNDNReportUseCase(
    cndnSummaryRepository,
  );
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);

  useFocusEffect(
    useCallback(() => {
      const initializeData = async () => {
        setIsLoading(true);
        await getAccountTypeList();
        await getRetailerList();
        await GetDashboardCNDNReport(1);
        setIsLoading(false);
      };
      setFromDate(moment().format('DD-MM-YYYY'));
      setToDate(moment().format('DD-MM-YYYY'));
      initializeData();
      dispatch(setFilter({isOpen: true}));
      return () => {
        setIsApiCall(false);
        setIsLoading(true);
        setFromDate(moment().format('DD-MM-YYYY'));
        setToDate(moment().format('DD-MM-YYYY'));
        setDateRangeVisible(false);
        setAccountTypeList([]);
        setRetailerList([]);
        setSelectedType(null);
        setSelectedAccount(null);
        setTransactions([]);
        setPagination([]);
        setDealerInfo([]);
        setCurrentPage(1);
        setShowPdfViewer(false);
        setPdfFilePath(null);
        setIsDownloading(false);
      };
    }, []),
  );

  const onSelectDateRange = (from: string, to: string) => {
    setFromDate(from);
    setToDate(to);
  };

  const handleReset = () => {
    setFromDate(moment().format('DD-MM-YYYY'));
    setToDate(moment().format('DD-MM-YYYY'));
    setSelectedType(null);
    setSelectedAccount(null);
    setCurrentPage(1);
    setTransactions([]);
    setPagination([]);
    setDealerInfo([]);
  };

  const getAccountTypeList = async () => {
    try {
      setIsTypeLoading(true);
      const accountTypeList = await accountTypeListUseCase.execute();
      if (accountTypeList.isValid) {
        setAccountTypeList(accountTypeList.result);
        setSelectedType(accountTypeList.result[0]);
      }
    } catch (error) {
      console.log('Error fetching account type list:', error);
      CommonToastModel('error', 'Failed to fetch account types', 3000);
    } finally {
      setIsTypeLoading(false);
    }
  };

  const getRetailerList = async () => {
    try {
      setIsAccountLoading(true);
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) {
        setIsAccountLoading(false);
        return;
      }
      const credentials: IGetRetailerListParams = {
        dealerCode: userDetails.default_dlr_code,
      };
      const retailerList = await retailerListUseCase.execute(credentials);
      if (retailerList.isValid) {
        setRetailerList(retailerList.result);
        setSelectedAccount(retailerList.result[0]);
      }
    } catch (error) {
      console.log('Error fetching retailer list:', error);
      CommonToastModel('error', 'Failed to fetch retailer list', 3000);
    } finally {
      setIsAccountLoading(false);
    }
  };

  const GetDashboardCNDNReport = async (pageNumber: number) => {
    try {
      setIsPaginationLoading(true);
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) {
        setIsPaginationLoading(false);
        return;
      }
      const credentials: IGetDashboardCNDNReportParams = {
        dealerCode: userDetails.default_dlr_code,
        childCode: selectedAccount?.RTLR_CODE || 'All',
        indicator: selectedType?.lov_code || '',
        type: 'D',
        pgNo: pageNumber,
        fromDate: moment(fromDate, 'DD-MM-YYYY').format('DD/MM/YYYY'),
        toDate: moment(toDate, 'DD-MM-YYYY').format('DD/MM/YYYY'),
      };
      console.log('Credentials:', credentials);
      const response = await dashboardCNDNReportUseCase.execute(credentials);
      console.log('Transactions:', response.Transactions);
      console.log('Pagination:', response.Pagination);
      console.log('Dealer Info:', response.DealerInfo);
      setTransactions(response.Transactions);
      setPagination(response.Pagination);
      setDealerInfo(response.DealerInfo);
    } catch (error) {
      console.log('Error fetching dashboard CNDN:', error);
      CommonToastModel('error', 'Failed to fetch CNDN data', 3000);
    } finally {
      setIsPaginationLoading(false);
    }
  };

  const handleSearch = async () => {
    setCurrentPage(1);
    if (!selectedType) {
      CommonToastModel('error', 'Please select a Type', 3000);
      return;
    }
    if (!selectedAccount) {
      CommonToastModel('error', 'Please select a A/C', 3000);
      return;
    }
    setIsLoading(true);
    await GetDashboardCNDNReport(1);
    setIsLoading(false);
  };

  const handleDownloadPDF = async () => {
    setIsDownloading(true);
    const userDetails = await getUserDetailsUseCase.execute();
    if (!userDetails) {
      setIsDownloading(false);
      return;
    }

    const credentials: IGetDashboardCNDNReportParams = {
      dealerCode: userDetails.default_dlr_code,
      childCode: selectedAccount?.RTLR_CODE || 'All',
      indicator: selectedType?.lov_code || '',
      type: 'R',
      pgNo: currentPage,
      fromDate: moment(fromDate, 'DD-MM-YYYY').format('DD/MM/YYYY'),
      toDate: moment(toDate, 'DD-MM-YYYY').format('DD/MM/YYYY'),
    };
    const formData = CREATE_FORMDATA(credentials);

    downloadPdf({
      endpoint:
        ALL_BASE_URL.baseUrlShakti + ALL_ENDPOINTS.GetDashboardCNDNReport,
      formData,
      fileNamePrefix: 'cndn_summary',
      userDetails,
      onSuccess: filePath => {
        setPdfFilePath(filePath);
        setShowPdfViewer(true);
        setIsDownloading(false);
      },
      onError: error => {
        console.log('PDF download error:', error);
        setIsDownloading(false);
        CommonToastModel('error', 'Failed to download PDF', 3000);
      },
    });
  };

  const tableColumns = [
    {
      header: 'Date',
      dataKey: 'Date',
      width: 1.5,
      cellType: 'TEXT' as const,
    },
    {
      header: 'No',
      dataKey: 'Number',
      width: 1.5,
      cellType: 'TEXT' as const,
      renderCell: (item: CNDNTransaction) => (
        <View style={{flexDirection: 'row', alignItems: 'center', gap: 8}}>
          <Text>{item.Number}</Text>
          <TouchableOpacity
            onPress={() => {
              Alert.alert(
                'Details',
                `Purpose/Reference:\n${
                  item.Description3 || 'N/A'
                }\n\nDescription:\n${item.Description2 || 'N/A'}`,
                [{text: 'OK'}],
              );
            }}
            style={{padding: 2, borderRadius: 10}}>
            <FontAwesome
              name="info-circle"
              size={16}
              color={Colors.primary_shades_bg_3}
            />
          </TouchableOpacity>
        </View>
      ),
    },
    {
      header: 'Type',
      dataKey: 'Type',
      width: 1.5,
      cellType: 'TEXT' as const,
    },
    {
      header: 'Amount',
      dataKey: 'Amount',
      width: 1.5,
      cellType: 'NUMBER' as const,
      renderCell: (item: CNDNTransaction) => (
        <Text
          style={{
            color: item.Amount.startsWith('-')
              ? Colors.RedColor
              : Colors.GreenColor,
            textAlign: 'right',
          }}>
          {item.Amount}
        </Text>
      ),
    },
  ];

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
          minDate={moment().subtract(5, 'year').format('DD-MM-YYYY')}
          maxDate={moment().format('DD-MM-YYYY')}
        />
      ),
    },
    {
      id: 'type',
      width: 'full',
      component: (
        <CustomDropdown
          label="Type"
          dataList={accountTypeList}
          selectedValue={selectedType}
          setSelectedValue={setSelectedType}
          lovValue={'lov_value'}
          requiredStar={true}
          showLoaderContent={isTypeLoading}
          readOnly={isTypeLoading}
        />
      ),
    },
    {
      id: 'A/C',
      width: 'full',
      component: (
        <CustomDropdown
          label="A/C"
          dataList={retailerList}
          selectedValue={selectedAccount}
          setSelectedValue={setSelectedAccount}
          lovValue={'RTLR_NAME'}
          requiredStar={true}
          showLoaderContent={isAccountLoading}
          readOnly={isAccountLoading}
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
        iconName="search"
        iconFamily="FontAwesome"
        useGradient={true}
        gradientColors={[
          Colors.primary_shades_bg_2,
          Colors.primary_shades_bg_5,
        ]}
      />
    </>
  );

  if (showPdfViewer && pdfFilePath) {
    return (
      <CustomPdfViewer
        visible={showPdfViewer}
        filePath={pdfFilePath}
        onClose={() => setShowPdfViewer(false)}
        showShare={true}
      />
    );
  }

  return (
    <View style={styles.mainContainer}>
      <CustomPageHeader
        navigation={navigation}
        headerTitle={'CNDN Summary'}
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

      <View style={styles.tableContainer}>
        {isLoading ? (
          <CustomUltraTableShimmer
            headerColumnNo={tableColumns.length}
            tableRowNo={5}
            tableColumnNo={tableColumns.length}
          />
        ) : (
          <CustomUltraTable
            data={transactions}
            columns={tableColumns}
            autoAdjustRowHeight
            fontSize={12}
            showDynamicPagination={true}
            isLoadingContent={isPaginationLoading}
            currentPage={currentPage - 1}
            totalPages={
              pagination[0]?.RemainingPages
                ? pagination[0].RemainingPages + 1
                : 1
            }
            onPageChange={page => {
              const newPage = page + 1;
              setCurrentPage(newPage);
              GetDashboardCNDNReport(newPage);
            }}
            paginationInfo={{
              page_no_desc: pagination[0]?.PageDescription,
              remaining_page: pagination[0]?.RemainingPages > 0,
            }}
            scrollable={true}
            maxHeight={tableHeight}
          />
        )}
      </View>
      {transactions.length > 0 && (
        <CustomFabButton name="download" onPress={handleDownloadPDF} />
      )}

      {/* Downloading Modal */}
      <CustomDownloadModal
        visible={isDownloading}
        onRequestClose={() => setIsDownloading(false)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: Colors.pageBackground,
  },
  tableContainer: {
    flex: 1,
    padding: 10,
  },
});

export default CNDNSummary;
