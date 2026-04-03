import { View, StyleSheet } from 'react-native';
import CustomInnerPageHeader from '../../../components/Header/CustomInnerPageHeader';
import { useCallback, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { GetUserDetailsUseCase } from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import { AuthRepository } from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import { SakshamOrderApprovalRepository } from '../../../../infrastructure/repositories/SakshamCCDistributor/SakshamOrderApprovalRepository';
import { DistPendingRtlrOrderUseCase } from '../../../../domain/useCases/SakshamCCDistributor/DistPendingRtlrOrderUseCase';
import { IDistPendingRtlrOrderParams } from '../../../../domain/repositories/ISakshamOrderApprovalRepository';
import { DistPendingRtlrDetails } from '../../../../domain/entities/SakshamCCDistributor/DistPendingRtlrResponse.entities';
import { DistPendingRtlrOrderDetails } from '../../../../domain/entities/SakshamCCDistributor/DistPendingRtlrOrderDetails.entities';
import { PaymentTypeDetails } from '../../../../domain/entities/SakshamCCDistributor/PaymentTypeDetails.entities';
import SakshamOrderApprovalCard from '../Components/SakshamOrderApproval/SakshamOrderApprovalCard';
import SakshamOrderApprovalItem from '../Components/SakshamOrderApproval/SakshamOrderApprovalItem';
import CustomFlatList from '../../../components/CustomFlatList';
import { useSearchAndLoadMore } from '../../../hooks/useSearchAndLoadMore';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import RetailerStockShimmer from '../Components/SakshamRetailerStock/RetailerStockShimmer';
import { COMMON_APP_ROUTE_NAME } from '../../../routes/CommonAppRoutes';

const SakshamOrderApprovalDetails = ({
  navigation,
  route,
}: {
  navigation: any;
  route: any;
}) => {
  const { retailerInfo }: { retailerInfo: DistPendingRtlrDetails } =
    route.params || {};
  const [isLoading, setIsLoading] = useState(false);
  const [isApiCall, setIsApiCall] = useState(false);
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const sakshamOrderApprovalRepository = new SakshamOrderApprovalRepository();
  const distPendingRtlrOrderUseCase = new DistPendingRtlrOrderUseCase(
    sakshamOrderApprovalRepository,
  );
  const [pendingOrders, setPendingOrders] = useState<
    DistPendingRtlrOrderDetails[]
  >([]);
  const [paymentTypes, setPaymentTypes] = useState<PaymentTypeDetails[]>([]);

  const { loadMoreData, hasMore, loadMore, resetLoadMore } = useSearchAndLoadMore(
    pendingOrders,
    [],
    {
      itemsPerPage: 5,
      initialPage: 1,
      onlyLoadMore: true,
    },
  );

  useFocusEffect(
    useCallback(() => {
      getDistPendingRtlrOrder();
    }, []),
  );

  const getDistPendingRtlrOrder = async () => {
    try {
      setIsLoading(true);
      setIsApiCall(true);
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) {
        setIsLoading(false);
        return;
      }
      const params: IDistPendingRtlrOrderParams = {
        dist_code: userDetails.default_dlr_code,
        rtlr_code: retailerInfo.DealerCode,
      };
      const response = await distPendingRtlrOrderUseCase.execute(params);
      setPendingOrders(response.PendingOrders || []);
      setPaymentTypes(response.PaymentTypes || []);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  const goToOrderDetails = (item: DistPendingRtlrOrderDetails) => {
    navigation.navigate('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.SakshamOrderApproveReject,
      params: {
        orderInfo: item,
        retailerInfo: retailerInfo,
        paymentTypes: paymentTypes,
        historyFlag: '0',
      },
    });
  };

  return (
    <View style={styles.container}>
      <CustomInnerPageHeader
        navigation={navigation}
        headerTitle={'Pending Order'}
        borderRadius={10}
      />

      <View style={styles.fixedCardContainer}>
        <SakshamOrderApprovalCard
          item={retailerInfo}
          showNavigateIcon={false}
        />
      </View>

      <View style={styles.listContainer}>
        {isLoading ? (
          <View style={{ padding: 10 }}>
            <CustomShimmerEffect
              customComponent={<RetailerStockShimmer />}
              count={3}
            />
          </View>
        ) : (
          <CustomFlatList
            data={loadMoreData}
            renderItem={({ item }) => (
              <SakshamOrderApprovalItem
                item={item}
                onPress={() => goToOrderDetails(item)}
              />
            )}
            keyExtractor={(_, idx) => idx.toString()}
            contentContainerStyle={{ padding: 10 }}
            showsVerticalScrollIndicator={false}
            isApiCall={isApiCall}
            hasMore={hasMore}
            onEndReached={loadMore}
            showShimmer={true}
            shimmerComponent={<RetailerStockShimmer />}
            shimmerCount={1}
            shimmerHeight={120}
            shimmerBorderRadius={8}
          />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  fixedCardContainer: {
    padding: 10,
    paddingBottom: 0,
  },
  listContainer: {
    flex: 1,
  },
});

export default SakshamOrderApprovalDetails;
