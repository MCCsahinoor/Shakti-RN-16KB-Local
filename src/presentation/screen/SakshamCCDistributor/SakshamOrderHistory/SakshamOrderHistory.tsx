import { View, StyleSheet } from 'react-native';
import CustomPageHeader from '../../../components/Header/CustomPageHeader';
import CustomFilters, { IFilterItem } from '../../../components/CustomFilters';
import { useCallback, useState } from 'react';
import React from 'react';
import CustomButton from '../../../components/AllInputs/CustomButtons';
import { Colors } from '../../../theme/theme';
import CustomDateRangePicker from '../../../components/AllInputs/CustomDateRangePicker';
import CustomDropdown from '../../../components/AllInputs/CustomDropdown';
import { GetUserDetailsUseCase } from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import { AuthRepository } from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import moment from 'moment';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../../store';
import { setFilter, toggleFilter } from '../../../store/reducers/filterSlice';
import { useFocusEffect } from '@react-navigation/native';
import { GetOrderStatusLOVUseCase } from '../../../../domain/useCases/SakshamCCDistributor/GetOrderStatusLOVUseCase';
import { CCDistOrderEntryRepository } from '../../../../infrastructure/repositories/SakshamCCDistributor/CCDistOrderEntryRepository';
import { OrderStatusItem } from '../../../../domain/entities/SakshamCCDistributor/OrderStatusResponse.entities';
import CustomFlatList from '../../../components/CustomFlatList';
import { useSearchAndLoadMore } from '../../../hooks/useSearchAndLoadMore';
import CCDistOrderListShimmer from '../Components/CCDistOrderEntry/CCDistOrderListShimmer';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import OrderHistoryCard from '../Components/SakshamOrderHistory/OrderHistoryCard';
import { COMMON_APP_ROUTE_NAME } from '../../../routes/CommonAppRoutes';
import { SakshamOrderHistoryRepository } from '../../../../infrastructure/repositories/SakshamCCDistributor/SakshamOrderHistoryRepository';
import { DistributorApplicableDealerListUseCase } from '../../../../domain/useCases/SakshamCCDistributor/DistributorApplicableDealerListUseCase';
import { DistGetListUseCase } from '../../../../domain/useCases/SakshamCCDistributor/DistGetListUseCase';
import {
  DistGetListParams,
  GetDistributorApplicableDealerListParams,
} from '../../../../domain/repositories/ISakshamOrderHistoryRepository';
import { DistributorApplicableDealerItem } from '../../../../domain/entities/SakshamCCDistributor/DistributorApplicableDealerListResponse.entities';
import { DistGetListItem } from '../../../../domain/entities/SakshamCCDistributor/DistGetListResponse.entities';
import { CommonToastModel } from '../../../utils/ToastMessageModel';

const SakshamOrderHistory = ({ navigation }: any) => {
  const dispatch = useDispatch<AppDispatch>();
  const { isOpen } = useSelector((state: RootState) => state.filter);
  const [isLoading, setIsLoading] = useState(false);
  const [isApiCall, setIsApiCall] = useState(false);
  const [fromDate, setFromDate] = useState(
    moment().subtract(7, 'd').format('DD-MM-YYYY'),
  );
  const [toDate, setToDate] = useState(moment().format('DD-MM-YYYY'));
  const [dateRangeVisible, setDateRangeVisible] = useState(false);
  const [dealerList, setDealerList] = useState<
    DistributorApplicableDealerItem[]
  >([]);
  const [selectedDealer, setSelectedDealer] =
    useState<DistributorApplicableDealerItem | null>(null);
  const [isDealerLoading, setIsDealerLoading] = useState(true);
  const [selectedStatus, setSelectedStatus] = useState<OrderStatusItem | null>(
    null,
  );
  const [statusList, setStatusList] = useState<OrderStatusItem[]>([]);
  const [isStatusLoading, setIsStatusLoading] = useState(true);
  const [orderHistoryList, setOrderHistoryList] = useState<DistGetListItem[]>(
    [],
  );
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const ccDistOrderEntryRepository = new CCDistOrderEntryRepository();
  const getOrderStatusLOVUseCase = new GetOrderStatusLOVUseCase(
    ccDistOrderEntryRepository,
  );
  const sakshamOrderHistoryRepository = new SakshamOrderHistoryRepository();
  const distributorApplicableDealerListUseCase =
    new DistributorApplicableDealerListUseCase(sakshamOrderHistoryRepository);
  const distGetListUseCase = new DistGetListUseCase(
    sakshamOrderHistoryRepository,
  );

  const {
    searchQuery,
    setSearchQuery,
    resetSearch,
    loadMoreData,
    hasMore,
    loadMore,
    resetLoadMore,
  } = useSearchAndLoadMore<DistGetListItem>(
    orderHistoryList,
    ['oh_id', 'oh_status', 'oh_status_desc'],
    { itemsPerPage: 10, initialPage: 1 },
  );

  useFocusEffect(
    useCallback(() => {
      GetDistributorApplicableDealerList();
      GetOrderStatusLOV();
      dispatch(setFilter({ isOpen: true }));
      return () => {
        setOrderHistoryList([]);
        setIsLoading(false);
        setIsApiCall(false);
        setIsDealerLoading(false);
        setIsStatusLoading(false);
        setFromDate(moment().subtract(7, 'd').format('DD-MM-YYYY'));
        setToDate(moment().format('DD-MM-YYYY'));
        setSelectedDealer(null);
      };
    }, []),
  );

  const GetDistributorApplicableDealerList = async () => {
    try {
      setIsDealerLoading(true);
      const userDetails = getUserDetailsUseCase.execute();
      if (!userDetails) {
        setIsLoading(false);
        return;
      }
      const params: GetDistributorApplicableDealerListParams = {
        Dlr_Code: userDetails.default_dlr_code,
      };
      const res = await distributorApplicableDealerListUseCase.execute(params);
      if (res && res.DealerList) {
        setDealerList(res.DealerList);
        setSelectedDealer(res.DealerList[0]);
      }
    } catch (error) {
      console.log('Error fetching dealer list:', error);
    } finally {
      setIsDealerLoading(false);
    }
  };

  const GetOrderStatusLOV = async () => {
    try {
      setIsStatusLoading(true);
      const res = await getOrderStatusLOVUseCase.execute();
      if (res && res.OrderStatusList) {
        setStatusList(res.OrderStatusList);
        setSelectedStatus(res.OrderStatusList[3]);
      }
    } catch (error) {
      console.log('Error fetching order status LOV:', error);
    } finally {
      setIsStatusLoading(false);
    }
  };

  const GetDistList = async () => {
    try {
      setIsLoading(true);
      setIsApiCall(true);
      // if (!selectedDealer) {
      //   CommonToastModel('error', 'Please select retailer');
      //   return;
      // }
      if (!selectedStatus) {
        CommonToastModel('error', 'Please select status');
        return;
      }
      const userDetails = getUserDetailsUseCase.execute();
      if (!userDetails) {
        setIsLoading(false);
        return;
      }

      const params: DistGetListParams = {
        dist_code: userDetails.default_dlr_code ?? '',
        rtlr_code: selectedDealer?.DealerCode ?? '',
        status_code: selectedStatus?.LovCode ?? '',
        frm_dt: moment(fromDate, 'DD-MM-YYYY').format('DD/MM/YYYY'),
        to_dt: moment(toDate, 'DD-MM-YYYY').format('DD/MM/YYYY'),
      };
      const res = await distGetListUseCase.execute(params);
      if (res && res.DistGetList) {
        setOrderHistoryList(res.DistGetList);
      }
      console.log('OrderList', res);
    } catch (error) {
      console.log('Error fetching order list:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const onSelectDateRange = (from: string, to: string) => {
    setFromDate(from);
    setToDate(to);
  };

  const handleReset = () => {
    setFromDate(moment().subtract(7, 'd').format('DD-MM-YYYY'));
    setToDate(moment().format('DD-MM-YYYY'));
    setSelectedDealer(null);
    setSelectedStatus(null);
    resetSearch();
    resetLoadMore();
    setOrderHistoryList([]);
  };

  const handleSearch = () => {
    GetDistList();
  };

  const handleLocalSearch = (value: string) => {
    setSearchQuery(value);
    resetLoadMore();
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
    {
      id: 'Retailer',
      width: 'full' as const,
      component: (
        <CustomDropdown
          label="Retailer"
          dataList={dealerList}
          selectedValue={selectedDealer}
          setSelectedValue={setSelectedDealer}
          lovValue={'DealerName'}
          requiredStar={false}
          showLoaderContent={isDealerLoading}
          readOnly={isDealerLoading}
        />
      ),
    },
    {
      id: 'Status',
      width: 'full' as const,
      component: (
        <CustomDropdown
          label="Status"
          dataList={statusList}
          selectedValue={selectedStatus}
          setSelectedValue={setSelectedStatus}
          lovValue={'lov_value'}
          requiredStar={true}
          showLoaderContent={isStatusLoading}
          readOnly={isStatusLoading}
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

  const goToOrderHistoryDetails = (item: DistGetListItem) => {
    navigation.navigate('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.SakshamOrderHistoryDetails,
      params: {
        orderInfo: item,
        selectedDealer: selectedDealer,
      },
    });
  };

  return (
    <View style={styles.mainContainer}>
      <CustomPageHeader
        navigation={navigation}
        headerTitle={'Order History List'}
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
      {isLoading ? (
        <View style={{}}>
          <CustomShimmerEffect
            count={3}
            height={100}
            width="100%"
            borderRadius={10}
            customComponent={<CCDistOrderListShimmer />}
          />
        </View>
      ) : (
        <CustomFlatList
          data={loadMoreData}
          renderItem={({ item }) => (
            <OrderHistoryCard
              item={item}
              onPress={() => goToOrderHistoryDetails(item)}
            />
          )}
          keyExtractor={(item, index) =>
            item.OhId.toString() + index.toString()
          }
          onEndReached={loadMore}
          hasMore={hasMore}
          isApiCall={isApiCall}
          contentContainerStyle={{ paddingBottom: 80 }}
          showShimmer={true}
          shimmerCount={1}
          shimmerHeight={100}
          shimmerWidth="100%"
          shimmerBorderRadius={10}
          shimmerComponent={<CCDistOrderListShimmer />}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: { flex: 1 },
});

export default SakshamOrderHistory;
