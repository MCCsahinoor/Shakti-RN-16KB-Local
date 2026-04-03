import { View, StyleSheet } from 'react-native';
import CustomFlatList from '../../../components/CustomFlatList';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import { SakshamUnservicedOrderRepository } from '../../../../infrastructure/repositories/SakshamCCDistributor/SakshamUnservicedOrderRepository';
import { InvoiceUnservicedOrdersUseCase } from '../../../../domain/useCases/SakshamCCDistributor/InvoiceUnservicedOrdersUseCase';
import { useCallback, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { IInvoiceUnservicedOrdersParams } from '../../../../domain/repositories/ISakshamUnservicedOrderRepository';
import { GetUserDetailsUseCase } from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import { AuthRepository } from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import { InvoiceUnservicedOrderItem } from '../../../../domain/entities/SakshamCCDistributor/InvoiceUnservicedOrdersResponse.entities';
import { groupBy } from '../../../utils/groupBy';
import CustomInnerPageHeader from '../../../components/Header/CustomInnerPageHeader';
import SakshamUnservicedOrderListItemShimmer from '../Components/SakshamUnservicedOrder/SakshamUnservicedOrderListItemShimmer';
import { useSearchAndLoadMore } from '../../../hooks/useSearchAndLoadMore';
import OrderItemCard from '../Components/SakshamUnservicedOrder/OrderItemCard';
import DealerInfoGradientCard from '../Components/SakshamUnservicedOrder/DealerInfoGradientCard';
import CustomFooter from '../../../components/CustomFooter';
import { COMMON_APP_ROUTE_NAME } from '../../../routes/CommonAppRoutes';

const actual_total = (
  sku_dnp: number,
  sku_nop: number,
  sku_discount_percent: number,
  sku_gst_rate: number,
): number => {
  const base = Number(sku_dnp) - Number(sku_discount_percent);
  return Number(sku_nop) * (base + base * (Number(sku_gst_rate) / 100));
};

const SakshamUnservicedOrderList = ({ navigation, route }: any) => {
  const { rtlrInfo } = route.params;
  const [isLoading, setIsLoading] = useState(false);
  const [isApiCall, setIsApiCall] = useState(false);
  const [invoiceUnservicedOrders, setInvoiceUnservicedOrders] = useState<
    InvoiceUnservicedOrderItem[]
  >([]);
  const [ordersListGrpBy, setOrdersListGrpBy] = useState<any>({});
  const [totalOrderValue, setTotalOrderValue] = useState(0);
  const sakshamUnservicedOrderRepository =
    new SakshamUnservicedOrderRepository();
  const invoiceUnservicedOrdersUseCase = new InvoiceUnservicedOrdersUseCase(
    sakshamUnservicedOrderRepository,
  );
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const groupedOrderArray = Object.values(
    ordersListGrpBy,
  ) as InvoiceUnservicedOrderItem[][];
  const { loadMoreData, hasMore, loadMore, resetLoadMore } = useSearchAndLoadMore(
    groupedOrderArray,
    [],
    {
      onlyLoadMore: true,
      itemsPerPage: 10,
    },
  );

  useFocusEffect(
    useCallback(() => {
      GetInvoiceUnservicedOrders();
      return () => {
        resetLoadMore();
      };
    }, []),
  );

  const GetInvoiceUnservicedOrders = async () => {
    try {
      setIsApiCall(true);
      setIsLoading(true);
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) {
        setIsLoading(false);
        return;
      }
      const params: IInvoiceUnservicedOrdersParams = {
        dist_code: userDetails.default_dlr_code,
        rtlr_code: rtlrInfo.DlrDealerCode,
      };
      const response = await invoiceUnservicedOrdersUseCase.execute(params);
      const orders = response.OrderList || [];
      let total = 0;
      orders.forEach(item => {
        total += actual_total(
          item.SkuDnp,
          item.SkuNop,
          item.SkuDiscPercentage,
          item.SkuGstRate,
        );
      });
      setTotalOrderValue(total);
      setInvoiceUnservicedOrders(orders);
      setOrdersListGrpBy(groupBy(orders, 'OhDisplayId'));
      resetLoadMore(); // <-- Move resetLoadMore here
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <CustomInnerPageHeader
        navigation={navigation}
        headerTitle={'Unserviced Order List'}
        borderRadius={10}
      />
      <DealerInfoGradientCard dealerName={rtlrInfo.dlr_dealer_name} />
      <View style={styles.contentContainer}>
        {isLoading ? (
          <View style={styles.listContainer}>
            <CustomShimmerEffect
              customComponent={<SakshamUnservicedOrderListItemShimmer />}
              count={10}
            />
          </View>
        ) : (
          <CustomFlatList
            data={loadMoreData}
            renderItem={({ item }) => (
              <OrderItemCard
                orderList={item}
                navigation={navigation}
                rtlrInfo={rtlrInfo}
                styles={styles}
              />
            )}
            keyExtractor={(item, index) =>
              item[0]?.OhDisplayId || index.toString()
            }
            contentContainerStyle={styles.listContainer}
            showsVerticalScrollIndicator={false}
            onEndReached={loadMore}
            hasMore={hasMore}
            isApiCall={isApiCall}
            showShimmer={true}
            shimmerComponent={<SakshamUnservicedOrderListItemShimmer />}
          />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  contentContainer: { flex: 1 },
  listContainer: { padding: 10 },
  cardWrapper: { marginBottom: 16 },
});
export default SakshamUnservicedOrderList;
