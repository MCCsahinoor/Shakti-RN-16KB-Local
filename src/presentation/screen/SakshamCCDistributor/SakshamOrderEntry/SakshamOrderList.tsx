import React, { useCallback, useState } from 'react';
import { View, Alert, StyleSheet } from 'react-native';
import LottieView from 'lottie-react-native';
import { SakshamOrderApprovalRepository } from '../../../../infrastructure/repositories/SakshamCCDistributor/SakshamOrderApprovalRepository';
import { OrderEntryValidateUseCase } from '../../../../domain/useCases/SakshamCCDistributor/OrderEntryValidateUseCase';
import { AuthRepository } from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import { GetUserDetailsUseCase } from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import { COMMON_APP_ROUTE_NAME } from '../../../routes/CommonAppRoutes';
import {
  IGetDistributorParams,
  IGetInvoiceDetailsParams,
  IGetSakshamOrderListParams,
} from '../../../../domain/repositories/ISakshamCreateInvoiceRepository';
import { SakshamCreateInvoiceRepository } from '../../../../infrastructure/repositories/SakshamCCDistributor/SakshamCreateInvoiceRepository';
import { GetDistributorUseCase } from '../../../../domain/useCases/SakshamCCDistributor/GetDistributorUseCase';
import { DistributorListItem } from '../../../../domain/entities/SakshamCCDistributor/DistributorListResponse.entities';
import { OrderStatusItem } from '../../../../domain/entities/SakshamCCDistributor/OrderStatusResponse.entities';
import { GetOrderStatusLOVUseCase } from '../../../../domain/useCases/SakshamCCDistributor/GetOrderStatusLOVUseCase';
import { CCDistOrderEntryRepository } from '../../../../infrastructure/repositories/SakshamCCDistributor/CCDistOrderEntryRepository';
import { SakshamOrderListUseCase } from '../../../../domain/useCases/SakshamCCDistributor/SakshamOrderListUseCase';
import { useFocusEffect } from '@react-navigation/native';
import CustomPageHeader from '../../../components/Header/CustomPageHeader';
import CustomFilters, { IFilterItem } from '../../../components/CustomFilters';
import CustomButton from '../../../components/AllInputs/CustomButtons';
import { Colors } from '../../../theme/theme';
import CustomDateRangePicker from '../../../components/AllInputs/CustomDateRangePicker';
import CustomDropdown from '../../../components/AllInputs/CustomDropdown';
import moment from 'moment';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../../store';
import { setFilter, toggleFilter } from '../../../store/reducers/filterSlice';
import CustomFlatList from '../../../components/CustomFlatList';
import { useSearchAndLoadMore } from '../../../hooks/useSearchAndLoadMore';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import CustomFooter from '../../../components/CustomFooter';
import { CommonToastModel } from '../../../utils/ToastMessageModel';
import SakshamOrderListShimmer from '../Components/SakshamOrderEntry/SakshamOrderListShimmer';
import SakshamOrderListCard from '../Components/SakshamOrderEntry/SakshamOrderListCard';
import { GetInvoiceDetailsUseCase } from '../../../../domain/useCases/SakshamCCDistributor/GetInvoiceDetailsUseCase';
import SakshamInvoiceCartModal from '../SakshamCreateInvoice/SakshamInvoiceCartModal';
import { BillingInfoRetailerItem } from '../../../../domain/entities/SakshamCCDistributor/BillingInfoRetailerListResponse.entities';
import { SakshamOrderListItem } from '../../../../domain/entities/SakshamCCDistributor/SakshamOrderListResponse.entities';
import { OrderEntryBillingDetailUseCase } from '../../../../domain/useCases/SakshamCCDistributor/OrderEntryBillingDetailUseCase';
import { BillingInfoRepository } from '../../../../infrastructure/repositories/SakshamCCDistributor/BillingInfoRepository';
import { BillingInfoDetailItem } from '../../../../domain/entities/SakshamCCDistributor/BillingInfoDetailResponse.entities';

interface OrderDetailItem {
  od_sku_dnp: number;
  od_nop_rtlr: number;
  od_sku_discount_percent: number;
  od_sku_gst_rate: number;
  removeItem: boolean;
  totalItemVal: string;
  [key: string]: any;
}
const SakshamOrderList = ({ navigation }: { navigation: any }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { isOpen } = useSelector((state: RootState) => state.filter);
  const sakshamOrderApprovalRepository = new SakshamOrderApprovalRepository();
  const orderEntryValidateUseCase = new OrderEntryValidateUseCase(
    sakshamOrderApprovalRepository,
  );
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const sakshamCreateInvoiceRepository = new SakshamCreateInvoiceRepository();
  const getDistributorUseCase = new GetDistributorUseCase(
    sakshamCreateInvoiceRepository,
  );
  const [isLoading, setIsLoading] = useState(false);
  const [isApiCall, setIsApiCall] = useState(false);
  const [fromDate, setFromDate] = useState(
    moment().subtract(7, 'd').format('DD-MM-YYYY'),
  );
  const [toDate, setToDate] = useState(moment().format('DD-MM-YYYY'));
  const [dateRangeVisible, setDateRangeVisible] = useState(false);
  const [distributor, setDistributor] = useState<DistributorListItem | null>(
    null,
  );
  const [selectedStatus, setSelectedStatus] = useState<OrderStatusItem | null>(
    null,
  );
  const [statusList, setStatusList] = useState<OrderStatusItem[]>([]);
  const [isStatusLoading, setIsStatusLoading] = useState(true);
  const [orderList, setOrderList] = useState<SakshamOrderListItem[]>([]);
  const [orderDetails, setOrderDetails] = useState<OrderDetailItem[]>([]);
  const [totalOrderValue, setTotalOrderValue] = useState(0);
  const [status, setStatus] = useState('');
  const [cartModalVisible, setCartModalVisible] = useState(false);
  const [selectedOrderInfo, setSelectedOrderInfo] =
    useState<SakshamOrderListItem | null>(null);
  const ccDistOrderEntryRepository = new CCDistOrderEntryRepository();
  const getOrderStatusLOVUseCase = new GetOrderStatusLOVUseCase(
    ccDistOrderEntryRepository,
  );
  const getSakshamOrderListUseCase = new SakshamOrderListUseCase(
    sakshamCreateInvoiceRepository,
  );
  const getInvoiceDetailsUseCase = new GetInvoiceDetailsUseCase(
    sakshamCreateInvoiceRepository,
  );
  const billingInfoRepository = new BillingInfoRepository();
  const billingInfoDetailUseCase = new OrderEntryBillingDetailUseCase(
    billingInfoRepository,
  );
  const [isInvoiceLoading, setIsInvoiceLoading] = useState(false);
  const {
    searchQuery,
    setSearchQuery,
    resetSearch,
    loadMoreData,
    hasMore,
    loadMore,
    resetLoadMore,
  } = useSearchAndLoadMore<any>(
    orderList,
    ['oh_display_id', 'oh_status', 'oh_status_desc'],
    { itemsPerPage: 10, initialPage: 1 },
  );
  const [retailer, setRetailer] = useState<BillingInfoRetailerItem | null>(
    null,
  );

  useFocusEffect(
    useCallback(() => {
      GetDistributor();
      GetOrderStatusLOV();
      getOrderEntryBillingInfoDetail();
      createDummyRetailer();
      dispatch(setFilter({ isOpen: true }));
      return () => {
        setFromDate(moment().subtract(7, 'd').format('DD-MM-YYYY'));
        setToDate(moment().format('DD-MM-YYYY'));
        setRetailer(null);
        setDistributor(null);
        setStatusList([]);
        setOrderDetails([]);
        setTotalOrderValue(0);
        setStatus('');
        setCartModalVisible(false);
        setSelectedOrderInfo(null);
        setDateRangeVisible(false);
        setSelectedStatus(null);
        setIsInvoiceLoading(false);
        setIsLoading(false);
        setIsApiCall(false);
        resetSearch();
        resetLoadMore();
        setOrderList([]);
      };
    }, []),
  );

  const getOrderEntryValidate = async () => {
    try {
      setIsInvoiceLoading(true);
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) {
        setIsInvoiceLoading(false);
        return;
      }
      const params = {
        dist_code: userDetails.default_dlr_code,
        rtlr_code: userDetails.userId,
      };
      const response = await orderEntryValidateUseCase.execute(params);
      setIsInvoiceLoading(false);
      const validateData = response.ValidateData;
      if (validateData.length > 0) {
        // Check if order entry is not allowed
        if (validateData[0].OrderEntryYn === 'N') {
          // Check billing info count
          if (validateData[0].BillingInfoCnt === 0) {
            Alert.alert('BILLING INFO', 'Sorry! Billing info not available.', [
              {
                text: 'OK',
                onPress: () => {
                  navigation.navigate('DrawerStack', {
                    screen: COMMON_APP_ROUTE_NAME.HomeScreen,
                  });
                },
              },
            ]);
            return;
          }
          // Check rebate count
          else if (validateData[0].RebateCnt === 0) {
            Alert.alert(
              'REBATE CONFIGURATION',
              'Sorry! Rebate configuration not available.',
              [
                {
                  text: 'OK',
                  onPress: () => {
                    navigation.navigate('DrawerStack', {
                      screen: COMMON_APP_ROUTE_NAME.HomeScreen,
                    });
                  },
                },
              ],
            );
            return;
          }
          // Check invoice configuration count
          else if (validateData[0].InvConfigCnt === 0) {
            Alert.alert(
              'INVOICE CONFIGURATION',
              'Sorry! Invoice configuration not available.',
              [
                {
                  text: 'OK',
                  onPress: () => {
                    navigation.navigate('DrawerStack', {
                      screen: COMMON_APP_ROUTE_NAME.HomeScreen,
                    });
                  },
                },
              ],
            );
            return;
          }
        }
      }
    } catch (error: any) {
      console.log(error);
    } finally {
      setIsInvoiceLoading(false);
    }
  };

  const GetDistributor = async () => {
    try {
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) {
        return;
      }
      const params: IGetDistributorParams = {
        rtlr_code: userDetails.userId,
      };
      const res = await getDistributorUseCase.execute(params);
      console.log('Distributor ===> ', res.DistributorList[0]);
      if (res.DistributorList && res.DistributorList.length > 0) {
        setDistributor(res.DistributorList[0]);
      } else {
        setDistributor(null);
      }
      await getOrderEntryValidate();
    } catch (error) {
      console.log('error ===> ', error);
    }
  };

  const GetOrderStatusLOV = async () => {
    try {
      setIsStatusLoading(true);
      const res = await getOrderStatusLOVUseCase.execute();
      if (res && res.OrderStatusList) {
        setStatusList(res.OrderStatusList);
        setSelectedStatus(res.OrderStatusList[3]);
      } else {
        setStatusList([]);
      }
    } catch (error) {
      console.log('Error fetching order status LOV:', error);
    } finally {
      setIsStatusLoading(false);
    }
  };

  const GetSakshamOrderList = async () => {
    try {
      if (!selectedStatus) {
        CommonToastModel('error', 'Please select a status', 3000);
        return;
      }
      setIsLoading(true);
      setIsApiCall(true);
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) {
        return;
      }
      const params: IGetSakshamOrderListParams = {
        rtlr_code: userDetails.default_dlr_code || '',
        status_code: selectedStatus?.LovCode || '',
        frm_dt: moment(fromDate, 'DD-MM-YYYY').format('DD/MM/YYYY'),
        to_dt: moment(toDate, 'DD-MM-YYYY').format('DD/MM/YYYY'),
      };
      const res = await getSakshamOrderListUseCase.execute(params);
      if (res && res.OrderList) {
        setOrderList(res.OrderList);
      } else {
        setOrderList([]);
      }
      console.log('SakshamOrderList ===> ', res.OrderList);
    } catch (error) {
      console.log('Error fetching saksham order list:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const actualTotal = (
    sku_dnp: number,
    sku_nop: number,
    sku_discount_percent: number,
    sku_gst_rate: number,
  ) => {
    const discountAmount =
      (Number(sku_dnp) * Number(sku_discount_percent)) / 100;
    return (
      Number(sku_nop) *
      (Number(sku_dnp) -
        Number(discountAmount) +
        (Number(sku_dnp) - Number(discountAmount)) *
        (Number(sku_gst_rate) / 100))
    );
  };

  const getInvoiceDetails = async (orderInfo: SakshamOrderListItem) => {
    try {
      setIsInvoiceLoading(true);
      setSelectedOrderInfo(orderInfo);
      const params: IGetInvoiceDetailsParams = {
        oh_id: orderInfo.OrderId || '',
      };
      const res = await getInvoiceDetailsUseCase.execute(params);
      if (res && res.OrderDetails) {
        console.log('res.OrderDetails ===> ', res.OrderDetails);
        const cartArrayData: OrderDetailItem[] = res.OrderDetails.map(
          (item: any) => ({
            ...item,
            removeItem: false,
            totalItemVal: (
              Number(item.od_sku_dnp || 0) * Number(item.od_nop_rtlr || 0)
            ).toFixed(2),
            // Map the data to match what the modal expects
            SkuCode: item.od_sku_code || item.SkuCode || '',
            SkuDesc: item.sku_desc || item.SkuDesc || 'N/A',
            SkuDnp: Number(item.od_sku_dnp || 0),
            SkuMrp: Number(item.od_sku_mrp || 0),
            OrderNopStep: Number(item.od_sku_nop_step || 1),
            SkuGstRate: Number(item.od_sku_gst_rate || 0),
            SkuDiscountAmt: Number(item.od_sku_discount_percent || 0),
            nop: Number(item.od_nop_rtlr || 0),
          }),
        );
        console.log('cartArrayData ===> ', cartArrayData);
        setOrderDetails(cartArrayData);
        let total = cartArrayData.reduce(
          (sum: number, item: OrderDetailItem) =>
            sum +
            actualTotal(
              Number(item.od_sku_dnp || 0),
              Number(item.od_nop_rtlr || 0),
              Number(item.od_sku_discount_percent || 0),
              Number(item.od_sku_gst_rate || 0),
            ),
          0,
        );
        setTotalOrderValue(Number(total.toFixed(2)));
        setCartModalVisible(true);
      }

      if (res?.OrderHeader && res.OrderHeader.length > 0) {
        setStatus(res.OrderHeader[0].OhStatus || '');
      }
    } catch (error) {
      console.log('Error in getInvoiceDetails:', error);
    } finally {
      setIsInvoiceLoading(false);
    }
  };

  const getOrderEntryBillingInfoDetail = async () => {
    try {
      setIsInvoiceLoading(true);
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) {
        setIsInvoiceLoading(false);
        return;
      }
      const response = await billingInfoDetailUseCase.execute({
        rtlr_code: userDetails.default_dlr_code,
      });
      setIsInvoiceLoading(false);
      if (response.BillingInfoDetail && response.BillingInfoDetail.length > 0) {
        const billingDetail: BillingInfoDetailItem =
          response.BillingInfoDetail[0];
        if (!billingDetail.BiName || billingDetail.BiName.trim() === '') {
          navigation.navigate('DrawerStack', {
            screen: COMMON_APP_ROUTE_NAME.BillingInfo,
            params: {
              retailer_data: {
                dealer_code: userDetails.default_dlr_code,
                dealer_name: userDetails.default_dlr_name,
              },
            },
          });
        }
      } else {
        navigation.navigate('DrawerStack', {
          screen: COMMON_APP_ROUTE_NAME.BillingInfo,
          params: {
            retailer_data: {
              dealer_code: userDetails.default_dlr_code,
              dealer_name: userDetails.default_dlr_name,
            },
          },
        });
      }
    } catch (error) {
      console.log('Error in getOrderEntryBillingInfoDetail:', error);
    } finally {
      setIsInvoiceLoading(false);
    }
  };

  const closeCartModal = () => {
    setCartModalVisible(false);
    setSelectedOrderInfo(null);
    setOrderDetails([]);
    setTotalOrderValue(0);
  };

  const onSelectDateRange = (from: string, to: string) => {
    setFromDate(from);
    setToDate(to);
  };

  const handleReset = () => {
    setFromDate(moment().subtract(7, 'd').format('DD-MM-YYYY'));
    setToDate(moment().format('DD-MM-YYYY'));
    setSelectedStatus(null);
    resetSearch();
    resetLoadMore();
    setOrderList([]);
  };

  const handleSearch = () => {
    GetSakshamOrderList();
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
        fontSize={12}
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
        fontSize={12}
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

  const goToInvoiceCategories = () => {
    navigation.navigate('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.SakshamInvoiceCategories,
      params: {
        unservicedInvoice: true,
      },
    });
  };

  const createDummyRetailer = async (): Promise<any | null> => {
    const userDetails = await getUserDetailsUseCase.execute();
    setRetailer({
      depot_code: '',
      dealer_code: userDetails?.default_dlr_code || '',
      dealer_name: userDetails?.default_dlr_name || '',
      billing_info_yn: 'Y',
      listRetailerBillingInfoListModel: null,
    } as unknown as BillingInfoRetailerItem);
  };

  return (
    <>
      <View style={styles.mainContainer}>
        <CustomPageHeader
          navigation={navigation}
          headerTitle={'Order List'}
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
              customComponent={<SakshamOrderListShimmer />}
            />
          </View>
        ) : (
          <CustomFlatList
            data={loadMoreData}
            renderItem={({ item }) => (
              <SakshamOrderListCard
                item={item}
                onPress={() => getInvoiceDetails(item)}
              />
            )}
            keyExtractor={(item, index) => index.toString()}
            onEndReached={loadMore}
            hasMore={hasMore}
            isApiCall={isApiCall}
            contentContainerStyle={{ paddingBottom: 50 }}
            showShimmer={true}
            shimmerCount={1}
            shimmerHeight={100}
            shimmerWidth="100%"
            shimmerBorderRadius={10}
            shimmerComponent={<SakshamOrderListShimmer />}
          />
        )}
      </View>
      <CustomFooter onPress={goToInvoiceCategories} title="NEW ORDER" />

      {cartModalVisible && (
        <SakshamInvoiceCartModal
          visible={cartModalVisible}
          onClose={closeCartModal}
          cartArray={orderDetails as any}
          totalOrderValue={totalOrderValue}
          retailer={retailer as unknown as BillingInfoRetailerItem}
          distributor={distributor as DistributorListItem}
          navigation={navigation}
          unservicedInvoice={false}
          selectedOrderStatus={status}
          selectedOrderId={selectedOrderInfo?.OrderId || '0'}
          onCartUpdate={(updatedCart: any) => {
            console.log('Cart updated:', updatedCart);
            setOrderDetails(updatedCart);
            let totalValue = 0;
            updatedCart.forEach((item: any) => {
              totalValue += actualTotal(
                item.od_sku_dnp || item.SkuDnp || 0,
                item.od_nop_rtlr || item.nop || 0,
                item.od_sku_discount_percent || item.SkuDiscountAmt || 0,
                item.od_sku_gst_rate || item.SkuGstRate || 0,
              );
            });
            setTotalOrderValue(totalValue);
          }}
          onOrderSuccess={() => {
            closeCartModal();
            navigation.navigate('DrawerStack', {
              screen: COMMON_APP_ROUTE_NAME.SakshamOrderList,
            });
          }}
        />
      )}

      {isInvoiceLoading && (
        <View style={styles.loaderOverlay}>
          <View style={styles.loaderContainer}>
            <LottieView
              source={require('../../../assets/lotty/Loading.json')}
              autoPlay
              loop
              style={styles.lottieAnimation}
            />
          </View>
        </View>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  mainContainer: { flex: 1 },
  loaderOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 999,
  },
  loaderContainer: {
    backgroundColor: 'white',
    paddingTop: 16,
    paddingHorizontal: 16,
    paddingBottom: 20,
    borderRadius: 8,
    alignItems: 'center',
    width: 120,
    height: 120,
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  loaderText: {
    marginTop: 8,
    fontSize: 14,
    color: Colors.primary_shades_bg_5,
    fontWeight: '500',
  },
  lottieAnimation: {
    width: 100,
    height: 100,
  },
});

export default SakshamOrderList;
