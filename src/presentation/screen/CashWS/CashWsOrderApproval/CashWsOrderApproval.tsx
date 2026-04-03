import { StyleSheet, View } from "react-native";
import { useCallback, useState } from "react";
import moment from "moment";
import { useFocusEffect } from "@react-navigation/native";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../../store";
import { GetLovDetailsDataProps } from "../../../../domain/entities/OrderAcceptence/GetLovDetailsData";
import { OrderAcceptanceRepository } from "../../../../infrastructure/repositories/OrderAcceptance/OrderAcceptanceRepository";
import { GetLovDetailsUseCase } from "../../../../domain/useCases/OrderAcceptance/GetLovDetails.UseCase";
import { I_Get_Lov_Details_Request, I_Get_Order_List_Request } from "../../../../domain/repositories/IOrderAcceptanceRepository";
import CustomFilters, { IFilterItem } from "../../../components/CustomFilters";
import CustomDateRangePicker from "../../../components/AllInputs/CustomDateRangePicker";
import CustomDropdown from "../../../components/AllInputs/CustomDropdown";
import CustomButton from "../../../components/AllInputs/CustomButtons";
import { Colors } from "../../../theme/theme";
import { setFilter, toggleFilter } from "../../../store/reducers/filterSlice";
import { GetOrderListUseCase } from "../../../../domain/useCases/OrderAcceptance/GetOrderList.UseCase";
import { CommonToastModel } from "../../../utils/ToastMessageModel";
import { GetOrderListDataProps } from "../../../../domain/entities/OrderAcceptence/GetOrderListData";
import CustomShimmerEffect from "../../../components/CustomShimmerEffect";
import CustomFlatList from "../../../components/CustomFlatList";
import { useSearchAndLoadMore } from "../../../hooks/useSearchAndLoadMore";
import OrderListCardItem from "./Components/OrderListCardItem";
import { COMMON_APP_ROUTE_NAME } from "../../../routes/CommonAppRoutes";
import OrderListCardShimmer from "./Components/OrderListCardShimmer";
import CustomInnerPageHeader from "../../../components/Header/CustomInnerPageHeader";


const OrderAcceptence = ({ navigation, route }: any) => {
  const [isLoading, setIsLoading] = useState(false);
  const [isApiCall, setIsApiCall] = useState(false);
  const [fromDate, setFromDate] = useState(moment().format('DD-MM-YYYY'));
  const [toDate, setToDate] = useState(moment().format('DD-MM-YYYY'));
  const [dateRangeVisible, setDateRangeVisible] = useState(false);
  const [orderListData, setOrderListData] = useState<GetOrderListDataProps[]>([]);
  const { isOpen } = useSelector((state: RootState) => state.filter);
  const dispatch = useDispatch<AppDispatch>();
  const [isStatusLoading, setIStatusLoading] = useState(false);
  const [statusList, setStatusList] = useState<GetLovDetailsDataProps[]>([]);
  const [selectedStatus, setSelectedStatus] = useState<GetLovDetailsDataProps | null>(null);
  const orderAcceptanceRepository = new OrderAcceptanceRepository();
  const lovDetailsUseCase = new GetLovDetailsUseCase(orderAcceptanceRepository);
  const orderListUseCase = new GetOrderListUseCase(orderAcceptanceRepository);

  const { setSearchQuery, loadMoreData, hasMore, loadMore, resetLoadMore } =
    useSearchAndLoadMore(
      orderListData,
      ['oh_dist_code', 'r_display_id', 'r_name', 'oh_display_id'],
      {
        itemsPerPage: 5,
        initialPage: 1,
      },
    );

  useFocusEffect(
    useCallback(() => {
      fetchStatusList();
      GetOrderList();
      dispatch(setFilter({ isOpen: true }));
      setFromDate(moment().subtract(7, 'd').format('DD-MM-YYYY'));
      setToDate(moment().format('DD-MM-YYYY'));
      return () => {
        setFromDate(moment().subtract(7, 'd').format('DD-MM-YYYY'));
        setToDate(moment().format('DD-MM-YYYY'));
        setIsLoading(false);
        setIsApiCall(false);
        resetLoadMore();
        setOrderListData([]);
      };
    }, []),
  );

  const handleSearch = async () => {
    setIsLoading(true);
    await GetOrderList();
    setIsLoading(false);
  };
  const onSelectDateRange = (from: string, to: string) => {
    setFromDate(from);
    setToDate(to);
  };
  const handleReset = () => {
    setSelectedStatus(null);
    setFromDate(moment().subtract(7, 'd').format('DD-MM-YYYY'));
    setToDate(moment().format('DD-MM-YYYY'));
    setIsLoading(false);
    setIsApiCall(false);
  };

  const fetchStatusList = async () => {
    try {
      setIStatusLoading(true);
      const data: I_Get_Lov_Details_Request = {
        lov_type: 'SUB_DEALER_ORDER_STATUS'
      }
      const res = await lovDetailsUseCase.execute(data);
      const rawStatuses = res.lovData || [];
      const statuses = rawStatuses.map((item: any) => ({
        ...item,
        lov_code: item.LovCode || item.lov_code,
        lov_value: item.LovValue || item.lov_value,
      }));

      setStatusList(statuses);
    } catch (error) {
      console.error("Error fetching status list", error);
    } finally {
      setIStatusLoading(false);
    }
  };


  const GetOrderList = async () => {
    try {
      setIsLoading(true);
      setIsApiCall(true);
      const params: I_Get_Order_List_Request = {
        from_date: fromDate,
        to_date: toDate,
        status: selectedStatus?.lov_code || "",
      };
      const res = await orderListUseCase.execute(params);
      setOrderListData(res?.lovData || []);
    } catch (error: any) {
      CommonToastModel('error', error.message, 5000);
    } finally {
      setIsLoading(false);
    }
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
      id: 'status',
      width: 'full',
      component: (
        <CustomDropdown
          label="Status"
          dataList={statusList}
          selectedValue={selectedStatus}
          setSelectedValue={setSelectedStatus}
          lovValue="lov_code"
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

  const handleItemPress = (item: GetOrderListDataProps) => {
    navigation.navigate('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.CashWsOrderApprovalDetails,
      params: {
        order_id: item.oh_hdr_id || 0,
        order_display_id: item.oh_display_id || '',
        confirmed_on: item.ConfirmedOn || '',
        distributor: item.Distributor || '',
        invoice_id: item.ih_invoice_display_id || '',
      },
    });
  };



  return (
    <View style={styles.mainContainer}>
      <CustomInnerPageHeader
        navigation={navigation}
        headerTitle={'Requisition List'}
        height={100}
        onlyCashWs={false}
      />
      <CustomFilters
        filterItems={filterItems}
        actionButtons={actionButtons}
        showLocalSearch={false}
        isOpen={isOpen}
        onToggle={() => dispatch(toggleFilter())}
        title="Search Filters"
      />
      {isLoading ? (
        <>
          <View style={styles.shimmerContainer}>
            <CustomShimmerEffect
              count={1}
              customComponent={<OrderListCardShimmer />}
              height={350}
              width="100%"
              borderRadius={8}
            />
          </View>
        </>
      ) : (
        <>
          <CustomFlatList
            data={loadMoreData}
            renderItem={({ item }) => (
              <OrderListCardItem item={item} onPress={handleItemPress} showArrowButton={true} />
            )}
            keyExtractor={(_, index) => index.toString()}
            contentContainerStyle={styles.listContainer}
            onEndReached={loadMore}
            onEndReachedThreshold={0.5}
            isApiCall={isApiCall}
            hasMore={hasMore}
            showShimmer={true}
            shimmerComponent={<OrderListCardShimmer />}
            shimmerHeight={350}
            shimmerWidth="100%"
            shimmerBorderRadius={8}
            shimmerCount={1}
          />
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: Colors.pageBackground,
  },
  listContainer: {
    padding: 10,
    paddingBottom: 100,
  },
  shimmerContainer: {
    marginHorizontal: 10,
    marginTop: 10,
  },
});

export default OrderAcceptence;
