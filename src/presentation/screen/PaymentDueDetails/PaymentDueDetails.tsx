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
import {Colors, Fonts} from '../../theme/theme';
import {CommonToastModel} from '../../utils/ToastMessageModel';
import {IGetRetailerListParams} from '../../../domain/repositories/IAccountStatementRepository';
import {useFocusEffect} from '@react-navigation/native';
import {setFilter, toggleFilter} from '../../store/reducers/filterSlice';
import {CommonPagination} from '../../../domain/entities/Common/CommonPagination.entities';
import CustomUltraTable from '../../components/CustomUltraTable';
import CustomAlert from '../Home/HomeComponents/Common/CustomAlert';
import IonIcon from 'react-native-vector-icons/Ionicons';
import CustomUltraTableShimmer from '../../components/Shimmer/CustomUltraTableShimmer';
import React from 'react';
import {I_Payment_Due_Request} from '../../../domain/repositories/IPaymentDueRepository';
import {GetPaymentDueUseCase} from '../../../domain/useCases/PaymentDue/PaymentDue.UseCase';
import {PaymentDueRepository} from '../../../infrastructure/repositories/PaymentDue/paymentDueRepository';
import {PaymentDueDetailsData} from '../../../domain/entities/PaymentDue/PaymentDueDetails';
import CustomCards from '../../components/CustomCards';
import {formatIndianCurrency} from '../../utils/formatIndianCurrency';
import CustomShimmerEffect from '../../components/CustomShimmerEffect';

const PaymentDueDetails = ({navigation}: any) => {
  const dispatch = useDispatch<AppDispatch>();
  const {isOpen} = useSelector((state: RootState) => state.filter);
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
  const [paymentDueList, setpaymentDueList] = useState<PaymentDueDetailsData[]>(
    [],
  );
  const [pagination, setPagination] = useState<CommonPagination[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const getUserDetailsUseCase = new GetUserDetailsUseCase(new AuthRepository());
  const getOutStandingTypeListUseCase = new OutStandingTypeListUseCase(
    new OutStandingDetailsRepository(),
  );
  const retailerListUseCase = new RetailerTypeListUseCase(
    new AccountStatementRepository(),
  );
  const getPaymentDueListRepository = new GetPaymentDueUseCase(
    new PaymentDueRepository(),
  );
  const getMinDate = () => moment().add(1, 'day').format('DD-MM-YYYY');
  const getMaxDate = () => moment().add(31, 'day').format('DD-MM-YYYY');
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
            minDate={getMinDate()}
            maxDate={getMaxDate()}
          />
        </View>
      ),
    },
    {
      id: 'type',
      width: 'full',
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
  ];
  const handleSearch = () => {
    setIsLoading(true);
    setIsLoading(false);
    setCurrentPage(1);
    //getpaymentDueList(1);
    getPaymentDueList(1);
  };
  const handleReset = () => {
    setFromDate(moment().format('DD-MM-YYYY'));
    setToDate(moment().format('DD-MM-YYYY'));
    setSelectedType(null);
    setSelectedAccount(null);
    setCurrentPage(1);
    getPaymentDueList(1);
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
  const getPaymentDueList = async (pageNumber: number) => {
    try {
      setIsPaginationLoading(true);
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) {
        setIsPaginationLoading(false);
        return;
      }
      const credentials: I_Payment_Due_Request = {
        dealerCode: userDetails.default_dlr_code,
        childCode: selectedAccount?.RTLR_CODE ?? 'ALL',
        indicator: selectedType?.lov_code ?? '2',
        pgNo: pageNumber,
        fromDate: moment(fromDate, 'DD-MM-YYYY').format('DD/MM/YYYY'),
        toDate: moment(toDate, 'DD-MM-YYYY').format('DD/MM/YYYY'),
      };
      const response = await getPaymentDueListRepository.execute(credentials);
      setpaymentDueList(response.PaymentDue);
      setPagination(response.Pagination);
    } catch (error) {
      console.log('Error fetching sales transaction list:', error);
    } finally {
      setIsPaginationLoading(false);
      setIsLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      const init = async () => {
        setIsLoading(true);
        await getOutStandingTypeList();
        await getRetailerList();
        // await getpaymentDueList(1);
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
      header: 'Doc No',
      dataKey: 'DvpdTrxNo',
      width: 1.2,
      cellType: 'TEXT' as const,
    },
    {
      header: 'Doc Date',
      dataKey: 'DvpdTrxDate',
      width: 2.2,
      cellType: 'TEXT' as const,
    },
    {
      header: 'Doc Type',
      dataKey: 'DvpdClass',
      width: 1.5,
      cellType: 'TEXT' as const,
    },
    {
      header: 'Amount',
      dataKey: 'DvpdAmount',
      width: 2.5,
      cellType: 'NUMBER' as const,
    },
  ];

  return (
    <>
      <CustomInnerPageHeader
        navigation={navigation}
        headerTitle={'Payment Due'}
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
          <View style={{marginHorizontal: 14, marginTop: 10}}>
            <CustomShimmerEffect
              count={1}
              height={80}
              width="100%"
              borderRadius={10}
            />
          </View>
        ) : (
          <View style={{marginBottom: 8}}>
            <CustomCards>
              <View style={{flexDirection: 'row', alignItems: 'center'}}>
                <View style={{flex: 1, padding: 8}}>
                  <View style={{paddingTop: 8}}>
                    <View
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: 4,
                      }}>
                      <Text
                        style={{
                          fontSize: 12,
                          fontWeight: '900',
                          color: '#555',
                          fontFamily: Fonts.RobotoMedium,
                          marginBottom: 4,
                        }}>
                        Total Amount:
                      </Text>
                      <Text
                        style={{
                          fontSize: 12,
                          fontWeight: '200',
                          color: Colors.color_black,
                          fontFamily: Fonts.RobotoMedium,
                          textAlign: 'right',
                        }}>
                        {formatIndianCurrency(pagination[0]?.TotalAmount) ||
                          '-'}
                      </Text>
                    </View>
                  </View>
                </View>
              </View>
            </CustomCards>
          </View>
        )}
        {isLoading ? (
          <CustomUltraTableShimmer
            headerColumnNo={tableColumns.length}
            tableRowNo={5}
            tableColumnNo={tableColumns.length}
          />
        ) : (
          <CustomUltraTable
            groupByField={'dlr_dealer_name'}
            enableGrouping={true}
            data={paymentDueList}
            columns={tableColumns}
            rowHeight={40}
            autoAdjustRowHeight={true}
            fontSize={10}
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
              getPaymentDueList(newPage);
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
    </>
  );
};

export default PaymentDueDetails;
