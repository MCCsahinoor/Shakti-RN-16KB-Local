import React, {useCallback, useState} from 'react';
import {View, Text, StyleSheet, Dimensions} from 'react-native';
import {Colors, Fonts} from '../../../theme/theme';
import Icon from 'react-native-vector-icons/MaterialIcons';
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
import {
  IGetDashboardSOAParams,
  IGetRetailerListParams,
} from '../../../../domain/repositories/IAccountStatementRepository';
import {GetUserDetailsUseCase} from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import {AuthRepository} from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import {IAccountTypeItem} from '../../../../domain/entities/AccountsWithBerger/AccountTypeList';
import {RetailerTypeListUseCase} from '../../../../domain/useCases/AccountsWithBerger/RetailerTypeListUseCase';
import {IRetailerTypeItem} from '../../../../domain/entities/AccountsWithBerger/RetailerTypeList';
import {DashboardSOAUseCase} from '../../../../domain/useCases/AccountsWithBerger/DashboardSOAUseCase';
import {
  ISOATransaction,
  ISOAPagination,
} from '../../../../domain/entities/AccountsWithBerger/DashboardSOADetails';
import CustomUltraTable from '../../../components/CustomUltraTable';
import {CommonToastModel} from '../../../utils/ToastMessageModel';
import {ALL_ENDPOINTS} from '../../../../infrastructure/adopter/Endpoints/endpoint';
import CustomUltraTableShimmer from '../../../components/Shimmer/CustomUltraTableShimmer';
import CustomPdfViewer from '../../../components/CustomPdfViewer';
import {downloadPdf} from '../../../utils/downloadPdf';
import {ALL_BASE_URL} from '../../../../infrastructure/adopter/BaseUrl/BaseUrl';
import {CREATE_FORMDATA} from '../../../../infrastructure/services/network/network';
import CustomDownloadModal from '../../../components/CustomDownloadModal';

const AccountStatement = ({navigation}: any) => {
  const dispatch = useDispatch<AppDispatch>();
  const {isOpen} = useSelector((state: RootState) => state.filter);
  const windowHeight = Dimensions.get('window').height;
  const tableHeight = isOpen ? windowHeight * 0.28 : windowHeight * 0.55;
  const [isLoading, setIsLoading] = useState(true);
  const [isPaginationLoading, setIsPaginationLoading] = useState(false);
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
  const [openingBalance, setOpeningBalance] = useState<ISOATransaction[]>([]);
  const [transactions, setTransactions] = useState<ISOATransaction[]>([]);
  const [closingBalance, setClosingBalance] = useState<ISOATransaction[]>([]);
  const [pagination, setPagination] = useState<ISOAPagination[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const accountStatementRepository = new AccountStatementRepository();
  const accountTypeListUseCase = new AccountTypeListUseCase(
    accountStatementRepository,
  );
  const retailerListUseCase = new RetailerTypeListUseCase(
    accountStatementRepository,
  );
  const dashboardSOAUseCase = new DashboardSOAUseCase(
    accountStatementRepository,
  );
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const [showPdfViewer, setShowPdfViewer] = useState(false);
  const [pdfFilePath, setPdfFilePath] = useState<string | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  useFocusEffect(
    useCallback(() => {
      const initializeData = async () => {
        setIsLoading(true);
        await getAccountTypeList();
        await getRetailerList();
        await getDashboardSOA(1);
        setIsLoading(false);
      };
      setFromDate(moment().format('DD-MM-YYYY'));
      setToDate(moment().format('DD-MM-YYYY'));
      initializeData();
      dispatch(setFilter({isOpen: true}));
      return () => {
        setIsLoading(true);
        setFromDate(moment().format('DD-MM-YYYY'));
        setToDate(moment().format('DD-MM-YYYY'));
        setDateRangeVisible(false);
        setAccountTypeList([]);
        setRetailerList([]);
        setSelectedType(null);
        setSelectedAccount(null);
        setOpeningBalance([]);
        setTransactions([]);
        setClosingBalance([]);
        setPagination([]);
        setCurrentPage(1);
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
    setOpeningBalance([]);
    setTransactions([]);
    setClosingBalance([]);
    setPagination([]);
  };

  const getAccountTypeList = async () => {
    try {
      setIsTypeLoading(true);
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) {
        setIsTypeLoading(false);
        return;
      }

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

  const getDashboardSOA = async (pageNumber: number) => {
    try {
      setIsPaginationLoading(true);
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) {
        setIsPaginationLoading(false);
        return;
      }
      const credentials: IGetDashboardSOAParams = {
        dealerCode: userDetails.default_dlr_code,
        childCode: selectedAccount?.RTLR_CODE || 'All',
        indicator: selectedType?.lov_code || '',
        type: 'D',
        pgNo: pageNumber.toString(),
        fromDate: moment(fromDate, 'DD-MM-YYYY').format('DD/MM/YYYY'),
        toDate: moment(toDate, 'DD-MM-YYYY').format('DD/MM/YYYY'),
      };
      console.log('Credentials:', credentials);
      console.log('Fetching page:', pageNumber);
      const dashboardSOA = await dashboardSOAUseCase.execute(credentials);
      if (dashboardSOA.isValid) {
        setOpeningBalance(dashboardSOA.openingBalance);
        setTransactions(dashboardSOA.transactions);
        setClosingBalance(dashboardSOA.closingBalance);
        setPagination(dashboardSOA.pagination);
        console.log('Page data received:', {
          page: pageNumber,
          transactions: dashboardSOA.transactions.length,
          pagination: dashboardSOA.pagination[0],
        });
      }
    } catch (error) {
      console.log('Error fetching dashboard SOA:', error);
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
    await getDashboardSOA(1);
    setIsLoading(false);
  };

  const handleDownloadPDF = async () => {
    setIsDownloading(true);
    const userDetails = await getUserDetailsUseCase.execute();
    if (!userDetails) {
      setIsDownloading(false);
      return;
    }

    const credentials = {
      dealerCode: userDetails.default_dlr_code,
      childCode: selectedAccount?.RTLR_CODE || 'All',
      indicator: selectedType?.lov_code || '',
      type: 'R',
      pgNo: currentPage.toString(),
      fromDate: moment(fromDate, 'DD-MM-YYYY').format('DD/MM/YYYY'),
      toDate: moment(toDate, 'DD-MM-YYYY').format('DD/MM/YYYY'),
    };
    const formData = CREATE_FORMDATA(credentials);

    downloadPdf({
      endpoint:
        ALL_BASE_URL.baseUrlShakti +
        ALL_ENDPOINTS.DownloadStatementOfAccountsReport,
      formData,
      fileNamePrefix: 'account_statement',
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
      dataKey: 'trx_date',
      width: 1,
      cellType: 'TEXT' as const,
    },
    {
      header: 'No',
      dataKey: 'trx_number',
      width: 1.5,
      cellType: 'TEXT' as const,
    },
    {
      header: 'Type',
      dataKey: 'trx_type',
      width: 1,
      cellType: 'TEXT' as const,
    },
    {
      header: 'Amount',
      dataKey: 'Amount',
      width: 1.5,
      cellType: 'NUMBER' as const,
      renderCell: (item: any) => (
        <Text
          style={{
            color: item.Amount.includes('(C)')
              ? Colors.RedColor
              : Colors.GreenColor,
            textAlign: 'right',
            fontSize: 12,
            fontFamily: Fonts.PoppinsMedium,
          }}>
          {item.Amount}
        </Text>
      ),
    },
  ];

  const getTableData = () => {
    const data = [];
    // Add Opening Balance
    if (openingBalance.length > 0) {
      data.push({
        isSpecialRow: true,
        type: 'opening',
        trx_date: 'Opening Balance',
        trx_number: '',
        trx_type: '',
        Amount: openingBalance[0]?.Amount,
      });
    }
    // Add Transactions - use all transactions from API as they are already paginated
    data.push(...transactions);
    // Add Closing Balance at the end of first page
    if (closingBalance.length > 0) {
      data.push({
        isSpecialRow: true,
        type: 'closing',
        trx_date: 'Closing Balance',
        trx_number: '',
        trx_type: '',
        Amount: closingBalance[0]?.Amount,
      });
    }
    return data;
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
        headerTitle={'Account Statement'}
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
            showOpeningBalanceRow={true}
            headerColumnNo={tableColumns.length}
            tableRowNo={5}
            tableColumnNo={tableColumns.length}
          />
        ) : (
          <CustomUltraTable
            data={getTableData()}
            columns={tableColumns}
            autoAdjustRowHeight
            fontSize={12}
            showDynamicPagination={true}
            isLoadingContent={isPaginationLoading}
            currentPage={currentPage - 1}
            totalPages={
              pagination[0]?.remaining_page
                ? pagination[0].remaining_page + 1
                : 1
            }
            onPageChange={page => {
              const newPage = page + 1;
              setCurrentPage(newPage);
              getDashboardSOA(newPage);
            }}
            paginationInfo={{
              page_no_desc: pagination[0]?.page_no_desc,
              remaining_page: pagination[0]?.remaining_page > 0,
            }}
            renderRow={(item: any) => {
              if (item.isSpecialRow) {
                const isCredit = item.Amount.includes('(C)');
                const isOpening = item.type === 'opening';
                const iconName = isOpening
                  ? 'account-balance'
                  : 'account-balance-wallet';
                const iconColor = isCredit
                  ? Colors.RedColor
                  : Colors.GreenColor;

                return (
                  <View
                    style={[styles.balanceRow, {borderLeftColor: iconColor}]}>
                    <View style={styles.balanceInfo}>
                      <View
                        style={[
                          styles.iconContainer,
                          {backgroundColor: iconColor + '15'},
                        ]}>
                        <Icon name={iconName} size={16} color={iconColor} />
                      </View>
                      <View style={styles.balanceTextContainer}>
                        <Text style={styles.balanceLabel}>{item.trx_date}</Text>
                      </View>
                    </View>
                    <View style={styles.amountContainer}>
                      <Text style={[styles.balanceAmount, {color: iconColor}]}>
                        {item.Amount}
                      </Text>
                      <Icon
                        name={isCredit ? 'trending-down' : 'trending-up'}
                        size={14}
                        color={iconColor}
                        style={styles.trendIcon}
                      />
                    </View>
                  </View>
                );
              }
              return null;
            }}
            scrollable={true}
            maxHeight={tableHeight}
          />
        )}
      </View>
      {transactions.length > 0 && (
        <View style={{marginBottom: 30}}>
          <CustomFabButton name="download" onPress={handleDownloadPDF} />
        </View>
      )}

      {/* Downloading Modal */}
      <CustomDownloadModal
        visible={isDownloading}
        onRequestClose={() => setIsDownloading(false)}
        title="Downloading Statement"
        subtitle={`Preparing statement for ${moment(
          fromDate,
          'DD-MM-YYYY',
        ).format('DD/MM/YYYY')} to ${moment(toDate, 'DD-MM-YYYY').format(
          'DD/MM/YYYY',
        )}`}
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
  tableContainer: {
    flex: 1,
    padding: 10,
  },
  balanceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginVertical: 5,
    marginHorizontal: 4,
    borderRadius: 10,
    backgroundColor: Colors.full_white,
    borderLeftWidth: 3,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 3,
  },
  balanceInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 5,
  },
  balanceTextContainer: {
    flex: 1,
  },
  balanceLabel: {
    fontSize: 11,
    color: Colors.textColor,
    fontFamily: Fonts.PoppinsMedium,
  },
  amountContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  balanceAmount: {
    fontSize: 12,
    letterSpacing: 0.3,
    marginRight: 6,
    fontFamily: Fonts.PoppinsSemiBold,
  },
  trendIcon: {
    marginLeft: 2,
  },
});

export default AccountStatement;
