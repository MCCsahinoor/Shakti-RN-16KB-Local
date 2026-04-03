import {useCallback, useEffect, useMemo, useState} from 'react';
import CustomFilters, {IFilterItem} from '../../components/CustomFilters';
import CustomInnerPageHeader from '../../components/Header/CustomInnerPageHeader';
import {Dimensions, Text, TouchableOpacity, View} from 'react-native';
import CustomDateRangePicker from '../../components/AllInputs/CustomDateRangePicker';
import CustomDropdown from '../../components/AllInputs/CustomDropdown';
import CustomButton from '../../components/AllInputs/CustomButtons';
import {useDispatch, useSelector} from 'react-redux';
import {AppDispatch, RootState} from '../../store';
import {IOutStandingTypeItem} from '../../../domain/entities/OutStandingDetails/OutStandingTypeList';
import {IRetailerTypeItem} from '../../../domain/entities/AccountsWithBerger/RetailerTypeList';
import {GetUserDetailsUseCase} from '../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import {AuthRepository} from '../../../infrastructure/repositories/AuthRepository/AuthRepository';
import {OutStandingTypeListUseCase} from '../../../domain/useCases/OutStandingDetails/OutStandingTypeListUseCase';
import {OutStandingDetailsRepository} from '../../../infrastructure/repositories/OutstandingDetails/OutStandingDetailsRepository';
import {RetailerTypeListUseCase} from '../../../domain/useCases/AccountsWithBerger/RetailerTypeListUseCase';
import {AccountStatementRepository} from '../../../infrastructure/repositories/AccountsWithBerger/AccountStatementRepository';
import moment from 'moment';
import {Colors} from '../../theme/theme';
import {CommonToastModel} from '../../utils/ToastMessageModel';
import {IGetRetailerListParams} from '../../../domain/repositories/IAccountStatementRepository';
import {useFocusEffect} from '@react-navigation/native';
import {setFilter, toggleFilter} from '../../store/reducers/filterSlice';
import {I_Order_List_Request} from '../../../domain/repositories/IOrderListRepository';
import {GetOrderListUseCase} from '../../../domain/useCases/OrderList/OrderList.usecase';
import {OrderListRepository} from '../../../infrastructure/repositories/OrderList/OrderListRepository';
import {OrderListDetails} from '../../../domain/entities/OrderList/OrderListDetails';
import {CommonPagination} from '../../../domain/entities/Common/CommonPagination.entities';
import CustomUltraTable from '../../components/CustomUltraTable';
import CustomAlert from '../Home/HomeComponents/Common/CustomAlert';
import IonIcon from 'react-native-vector-icons/Ionicons';
import CustomUltraTableShimmer from '../../components/Shimmer/CustomUltraTableShimmer';
import React from 'react';

const OrdersThroughAppDetails = ({navigation}: any) => {
  const dispatch = useDispatch<AppDispatch>();
  const {isOpen} = useSelector((state: RootState) => state.filter);
  const maxDate = moment().format('YYYY-MM-DD');
  const windowHeight = Dimensions.get('window').height;
  const tableHeight = isOpen ? windowHeight * 0.35 : windowHeight * 0.54;
  const [isPaginationLoading, setIsPaginationLoading] = useState(false);
  const [OutStandingTypeList, setOutStandingTypeList] = useState<
    IOutStandingTypeItem[]
  >([]);
  const [retailerList, setRetailerList] = useState<IRetailerTypeItem[]>([]);
  const [dateRangeVisible, setDateRangeVisible] = useState(false);
  const [isTypeLoading, setIsTypeLoading] = useState(false);
  const [isAccountLoading, setIsAccountLoading] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedType, setSelectedType] = useState<IOutStandingTypeItem | null>(
    null,
  );
  const [selectedAccount, setSelectedAccount] =
    useState<IRetailerTypeItem | null>(null);
  const [fromDate, setFromDate] = useState(moment().format('DD-MM-YYYY'));
  const [toDate, setToDate] = useState(moment().format('DD-MM-YYYY'));
  const [orderlist, setOrderlist] = useState<OrderListDetails[]>([]);
  const [pagination, setPagination] = useState<CommonPagination[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertTitle, setAlertTitle] = useState('');
  const [alertMessage, setAlertMessage] = useState<React.ReactNode>(null);

  const getUserDetailsUseCase = new GetUserDetailsUseCase(new AuthRepository());
  const getOutStandingTypeListUseCase = new OutStandingTypeListUseCase(
    new OutStandingDetailsRepository(),
  );
  const retailerListUseCase = new RetailerTypeListUseCase(
    new AccountStatementRepository(),
  );
  const getorderListRepository = new GetOrderListUseCase(
    new OrderListRepository(),
  );

  const onSelectDateRange = (from: string, to: string) => {
    setFromDate(from);
    setToDate(to);
  };

  const filterItems: IFilterItem[] = [
    {
      id: 'dateRange',
      width: 'full',
      component: (
        <View>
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
        </View>
      ),
    },
    {
      id: 'type',
      width: 'half',
      component: (
        <View>
          <CustomDropdown
            label="Type"
            dataList={OutStandingTypeList}
            selectedValue={selectedType}
            setSelectedValue={setSelectedType}
            lovValue="lov_value"
            requiredStar={true}
            showLoaderContent={isTypeLoading}
            readOnly={isTypeLoading}
          />
        </View>
      ),
    },
    {
      id: 'account',
      width: 'half',
      component: (
        <View>
          <CustomDropdown
            label="A/C"
            dataList={retailerList}
            selectedValue={selectedAccount}
            setSelectedValue={setSelectedAccount}
            lovValue="RTLR_NAME"
            requiredStar={true}
            showLoaderContent={isAccountLoading}
            readOnly={isAccountLoading}
          />
        </View>
      ),
    },
  ];
  const handleSearch = () => {
    setIsLoading(true);
    setIsLoading(false);
    setCurrentPage(1);
    getOrderList(1);
  };
  const handleReset = () => {
    setFromDate(moment().format('DD-MM-YYYY'));
    setToDate(moment().format('DD-MM-YYYY'));
    setSelectedType(null);
    setSelectedAccount(null);
    setCurrentPage(1);
    getOrderList(1);
  };
  const actionButtons = (
    <>
      <View>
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
      </View>
      <View>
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
      </View>
    </>
  );
  const getOutStandingTypeList = async () => {
    try {
      setIsTypeLoading(true);
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) return;

      const accountTypeList = await getOutStandingTypeListUseCase.execute();
      if (accountTypeList.isValid) {
        setOutStandingTypeList(accountTypeList.result);
        setSelectedType(accountTypeList.result[0]);
      }
    } catch (error) {
      CommonToastModel('error', 'Failed to fetch account types', 3000);
    } finally {
      setIsTypeLoading(false);
    }
  };
  const getRetailerList = async () => {
    try {
      setIsAccountLoading(true);
      const user = await getUserDetailsUseCase.execute();
      if (!user) return;

      const credentials: IGetRetailerListParams = {
        dealerCode: user.default_dlr_code,
      };
      const retailerListResult = await retailerListUseCase.execute(credentials);
      if (retailerListResult.isValid) {
        setRetailerList(retailerListResult.result);
        setSelectedAccount(retailerListResult.result[0]);
      }
    } catch (error) {
      CommonToastModel('error', 'Failed to fetch retailer list', 3000);
    } finally {
      setIsAccountLoading(false);
    }
  };
  const getOrderList = async (pageNumber: number) => {
    try {
      setIsPaginationLoading(true);
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) {
        setIsPaginationLoading(false);
        return;
      }
      const credentials: I_Order_List_Request = {
        dealerCode: userDetails.default_dlr_code,
        childCode: selectedAccount?.RTLR_CODE ?? 'ALL',
        indicator: selectedType?.lov_code ?? '2',
        pgNo: pageNumber,
        fromDate: moment(fromDate, 'YYYY-MM-DD').format('DD/MM/YYYY'),
        toDate: moment(toDate, 'YYYY-MM-DD').format('DD/MM/YYYY'),
      };
      const response = await getorderListRepository.execute(credentials);
      setOrderlist(response.OrderList);
      setPagination(response.Pagination);
    } catch (error) {
      console.log('Error fetching sales transaction list:', error);
    } finally {
      setIsPaginationLoading(false);
      setIsLoading(false);
    }
  };
  const showTrxAlert = (row: any) => {
    const {ORAORDNO, ORAORDDT, ORDID} = row;
    if (!ORAORDNO && !ORAORDDT) {
      CommonToastModel('error', 'No Record Found', 3000);
      return;
    }
    setAlertTitle(`Order No: ${ORDID}`);
    setAlertMessage(
      <View>
        <Text style={{marginBottom: 5}}>
          <Text style={{fontWeight: 'bold'}}>Order NO:</Text>{' '}
          {ORAORDNO ?? 'N/A'}
        </Text>
        <Text style={{marginBottom: 5}}>
          <Text style={{fontWeight: 'bold'}}>Order Date:</Text>{' '}
          {ORAORDDT ?? 'N/A'}
        </Text>
      </View>,
    );
    setAlertVisible(true);
  };

  useFocusEffect(
    useCallback(() => {
      const init = async () => {
        setIsLoading(true);
        await getOutStandingTypeList();
        await getRetailerList();
        await getOrderList(1);
        setIsLoading(false);
      };
      setFromDate(moment().format('DD-MM-YYYY'));
      setToDate(moment().format('DD-MM-YYYY'));
      init();
      dispatch(setFilter({isOpen: true}));
      return () => {
        setFromDate(moment().format('DD-MM-YYYY'));
        setToDate(moment().format('DD-MM-YYYY'));
        setOutStandingTypeList([]);
        setRetailerList([]);
        setSelectedType(null);
        setSelectedAccount(null);
        setIsLoading(true);
        setCurrentPage(1);
      };
    }, []),
  );
  const tableColumns = [
    {
      header: 'Date',
      dataKey: 'ORDDT',
      width: 1.2,
      cellType: 'TEXT' as const,
    },
    {
      header: 'No',
      dataKey: 'ORDID',
      width: 2.2,
      cellType: 'TEXT' as const,
      renderCell: (row: any) => (
        <TouchableOpacity
          style={{marginLeft: 6}}
          onPress={() => showTrxAlert(row)}>
          <View style={{flexDirection: 'row', alignItems: 'center', gap: 2}}>
            <Text style={{fontSize: 10}}>{row.ORDID}</Text>
            <IonIcon
              name="information-circle"
              size={13}
              color={Colors.primary_shades_bg_4}
            />
          </View>
        </TouchableOpacity>
      ),
    },
    {
      header: 'Amount',
      dataKey: 'ORDVAL',
      width: 1.5,
      cellType: 'NUMBER' as const,
    },
    {
      header: 'Status',
      dataKey: 'ORDSTATUS',
      width: 2.5,
      cellType: 'TEXT' as const,
      // renderCell: (row: any) => (
      //   <View style={{ flexDirection: 'row', alignItems: 'center' }}>
      //     <Text style={{ fontSize: 10 }}>{row.ORDSTATUS}</Text>
      //   </View>
      // ),
    },
  ];

  useEffect(() => {
    console.log('orderlist>>>>>>>>>.', orderlist);
  }, [orderlist]);

  return (
    <>
      <CustomInnerPageHeader
        navigation={navigation}
        headerTitle={'Orders List'}
        height={100}
      />
      <CustomFilters
        filterItems={filterItems}
        actionButtons={actionButtons}
        showLocalSearch={false}
        isOpen={isOpen}
        onToggle={() => dispatch(toggleFilter())}
        title="Search Filters"
      />
      <View
        style={{
          flex: 1,
          padding: 7,
        }}>
        {isLoading ? (
          <CustomUltraTableShimmer
            headerColumnNo={tableColumns.length}
            tableRowNo={5}
            tableColumnNo={tableColumns.length}
          />
        ) : (
          <CustomUltraTable
            data={orderlist}
            columns={tableColumns}
            enableGrouping={true}
            groupByField="DlrDealerName"
            rowHeight={40}
            fontSize={10}
            showDynamicPagination={true}
            isLoadingContent={isPaginationLoading}
            autoAdjustRowHeight={true}
            currentPage={currentPage - 1}
            totalPages={
              pagination[0]?.RemainingPages
                ? pagination[0].RemainingPages + 1
                : 1
            }
            onPageChange={page => {
              const newPage = page + 1;
              setCurrentPage(newPage);
              getOrderList(newPage);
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
      <CustomAlert
        visible={alertVisible}
        onClose={() => setAlertVisible(false)}
        title={alertTitle}
        message={alertMessage}
      />
    </>
  );
};

export default OrdersThroughAppDetails;
