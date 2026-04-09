import {useCallback, useEffect, useRef, useState} from 'react';
import {View, Text, ScrollView} from 'react-native';
import moment from 'moment';
import {useDispatch, useSelector} from 'react-redux';
import {useFocusEffect} from '@react-navigation/native';
import CustomInnerPageHeader from '../../components/Header/CustomInnerPageHeader';
import CommonDashboardFilter from '../Home/HomeComponents/Common/CommonDashboardFilter';
import {I_Get_Dashboard_Sales_Request} from '../../../domain/repositories/IPrimarySalesDetails';
import {GetDashboardSalesUseCase} from '../../../domain/useCases/PrimarySalesDetails/GetDashboardSales.UseCase';
import {PrimarySalesDetailsRepository} from '../../../infrastructure/repositories/PrimarySalesDetails/PrimarySalesDetailsRepository';
import {AuthRepository} from '../../../infrastructure/repositories/AuthRepository/AuthRepository';
import {GetUserDetailsUseCase} from '../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import {AppDispatch, RootState, store} from '../../store';
import {setFilter, resetDashboardSearchFilter} from '../../store/reducers/filterSlice';
import {getInitialDashboardSearchFilter} from '../../store/types/filter.interface';
import {styles} from './Style';
import SalesSummaryTable from './Components/SalesSummaryTable';
import {COMMON_APP_ROUTE_NAME} from '../../routes/CommonAppRoutes';
import CustomUltraTableShimmer from '../../components/Shimmer/CustomUltraTableShimmer';
import PurePieChart from '../../components/PieChart';
import CustomSwitchBox from '../../components/AllInputs/CustomSwitchBox';
import CustomCards from '../../components/CustomCards';
import {GetDashboardSalesData} from '../../../domain/entities/PrimarySalesDetails/GetDashboardSalesData';
import React from 'react';
import PieLoader from './Components/pieLoader';
import {CommonToastModel} from '../../utils/ToastMessageModel';

const PrimarySales = ({navigation, route}: any) => {
  const dispatch = useDispatch<AppDispatch>();
  const {dashboardSearch} = useSelector((state: RootState) => state.filter);
  const dashboardSearchSafe =
    dashboardSearch ?? getInitialDashboardSearchFilter();
  const today = moment().format('DD-MM-YYYY');
  const {minDate: routeMinDate} = route.params || {};
  const minDate = routeMinDate ?? today;
  const {selectedValue, asOnDate, toDate, selectedType, selectedAccount} =
    dashboardSearchSafe;
  const [isApiCallInProgress, setIsApiCallInProgress] = useState(false);
  const [dashboardSummaryData, setDashboardSummaryData] = useState<any[]>([]);
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const getDashboardSalesDataRepository = new GetDashboardSalesUseCase(
    new PrimarySalesDetailsRepository(),
  );
  const [selectedSwitchValue, setSelectedSwitchValue] = useState<any>('TY');
  const [pieData, setPieData] = useState<any[]>([]);
  const [userDetailsData, setUserDetailsData] = useState<any>(null);
  const hasFetchedOnFocusRef = useRef(false);

  useEffect(() => {
    const unsubscribe = navigation.addListener('beforeRemove', () => {
      dispatch(resetDashboardSearchFilter());
    });
    return unsubscribe;
  }, [navigation, dispatch]);

  useFocusEffect(
    useCallback(() => {
      dispatch(setFilter({isOpen: true}));
      if (!hasFetchedOnFocusRef.current) {
        hasFetchedOnFocusRef.current = true;
        GetDashboardSales();
      }
    }, []),
  );

  const handleSearch = () => {
    GetDashboardSales();
  };

  const handleReset = () => {
    dispatch(resetDashboardSearchFilter());
    setDashboardSummaryData([]);
    setPieData([]);
    GetDashboardSales();
  };

  const GetDashboardSales = async () => {
    const currentState = store().getState() as RootState;
    const filter = currentState.filter.dashboardSearch ?? getInitialDashboardSearchFilter();
    try {
      setIsApiCallInProgress(true);
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) return;
      setUserDetailsData(userDetails);

      const params: I_Get_Dashboard_Sales_Request = {
        dealerCode: userDetails.default_dlr_code,
        childCode: filter.selectedAccount?.RTLR_CODE ?? 'ALL',
        asOnDate: moment(filter.asOnDate, 'DD-MM-YYYY').format('DD/MM/YYYY'),
        toDate: moment(filter.toDate, 'DD-MM-YYYY').format('DD/MM/YYYY'),
        type: filter.selectedValue?.value ?? 'MTD',
        indicator: filter.selectedType?.lov_code ?? '2',
      };
      console.log('params:', params);
      const response = await getDashboardSalesDataRepository.execute(params);
      if (response?.data && response?.data.length > 0) {
        setDashboardSummaryData(response?.data);
      } else {
        setDashboardSummaryData([]);
      }
      if (response?.piedata && response?.piedata.length > 0) {
        setPieData(response?.piedata);
      } else {
        setPieData([]);
      }
    } catch (error) {
      console.log('Dashboard sales error:', error);
    } finally {
      setIsApiCallInProgress(false);
    }
  };

  const handleItemPressProducts = () => {
    navigation.navigate('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.PrimarySalesProducts,
      params: {
        selectedAccount: selectedAccount,
        asOnDate: moment(asOnDate, 'DD-MM-YYYY').format('DD/MM/YYYY'),
        toDate:
          selectedValue?.value === 'PERIOD'
            ? moment(toDate, 'DD-MM-YYYY').format('DD/MM/YYYY')
            : '',
        selectedValue: selectedValue,
        selectedType: selectedType,
      },
    });
  };

  const handleItemPressInvoice = () => {
    navigation.navigate('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.PrimarySalesInvoice,
      params: {
        selectedAccount: selectedAccount,
        asOnDate: moment(asOnDate, 'DD-MM-YYYY').format('DD/MM/YYYY'),
        toDate:
          selectedValue?.value === 'PERIOD'
            ? moment(toDate, 'DD-MM-YYYY').format('DD/MM/YYYY')
            : '',
        selectedValue: selectedValue,
        selectedType: selectedType,
        userGroupCode: userDetailsData?.userGroupCode,
      },
    });
  };

  const getPieChartData = () => {
    if (!pieData || pieData.length === 0) return [];

    return pieData
      .filter((item: GetDashboardSalesData) =>
        item.shouldInclude(selectedSwitchValue),
      )
      .map((item: GetDashboardSalesData) => ({
        label: item.Label,
        value: item.getValueByType(selectedSwitchValue),
        color: item.getColor(),
      }));
  };

  return (
    <>
      <CustomInnerPageHeader
        navigation={navigation}
        headerTitle="Sales"
        height={100}
      />
      <CommonDashboardFilter
        onSearch={handleSearch}
        onReset={handleReset}
        isAccountDropdownVisible={true}
        minDate={minDate}
        isApiCallInProgress={isApiCallInProgress}
      />
      <ScrollView>
        {isApiCallInProgress ? (
          <View style={{flex: 1, marginHorizontal: 14, marginTop: 10}}>
            <CustomUltraTableShimmer
              headerColumnNo={4}
              tableRowNo={2}
              tableColumnNo={4}
            />
          </View>
        ) : (
          <SalesSummaryTable
            dashboardSummaryData={dashboardSummaryData}
            goProducts={handleItemPressProducts}
            goInvoice={handleItemPressInvoice}
            userGroupCode={userDetailsData?.userGroupCode}
          />
        )}
        <View style={{display: 'flex', flexDirection: 'row'}}>
          <View style={styles.card}>
            <CustomCards>
              <View style={styles.header}>
                <Text style={styles.title}>Overview</Text>
                <View style={styles.toggleGroup}>
                  <CustomSwitchBox
                    defaultTrue={false}
                    onPress={value => {
                      setSelectedSwitchValue(value);
                    }}
                    boxheight={35}
                    fontSize={13}
                    disabled={false}
                    options={[
                      {title: 'Last Year', value: 'LY'},
                      {title: 'This Year', value: 'TY'},
                    ]}
                    selectedValue={selectedSwitchValue}
                  />
                </View>
                {isApiCallInProgress ? (
                  <PieLoader />
                ) : (
                  <PurePieChart data={getPieChartData()} />
                )}
              </View>
            </CustomCards>
          </View>
        </View>
      </ScrollView>
    </>
  );
};

export default PrimarySales;
