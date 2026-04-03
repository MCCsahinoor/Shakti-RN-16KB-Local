import React, { useCallback, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors, Fonts } from '../../../theme/theme';
import CustomPageHeader from '../../../components/Header/CustomPageHeader';
import { CCDistOrderApprovalRepository } from '../../../../infrastructure/repositories/SakshamCCDistributor/CCDistOrderApprovalRepository';
import { OrderApprovalPendingRetailerUseCase } from '../../../../domain/useCases/SakshamCCDistributor/OrderApprovalPendingRetailerUseCase';
import { useFocusEffect } from '@react-navigation/native';
import { OrderApprovalGetPendingRetailerParams } from '../../../../domain/repositories/ICCDistOrderApprovalRepository';
import { AuthRepository } from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import { GetUserDetailsUseCase } from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import { CCDistOrderApprovalPendingRetailerDetails } from '../../../../domain/entities/SakshamCCDistributor/CCDistOrderApprovalPendingRetailerResponse.entities';
import CustomFlatList from '../../../components/CustomFlatList';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import { useSearchAndLoadMore } from '../../../hooks/useSearchAndLoadMore';
import CCDistOrderListShimmer from '../Components/CCDistOrderEntry/CCDistOrderListShimmer';
import RetailerApprovalCard from '../Components/CCDistOrderApproval/RetailerApprovalCard';
import { COMMON_APP_ROUTE_NAME } from '../../../routes/CommonAppRoutes';
import CustomFooter from '../../../components/CustomFooter';

const CCDistOrderApproval = ({ navigation }: any) => {
  const [pendingRetailer, setPendingRetailer] = useState<
    CCDistOrderApprovalPendingRetailerDetails[]
  >([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isApiCall, setIsApiCall] = useState(false);
  const ccDistributorOrderApprovalRepository =
    new CCDistOrderApprovalRepository();
  const orderApprovalPendingRetailerUseCase =
    new OrderApprovalPendingRetailerUseCase(
      ccDistributorOrderApprovalRepository,
    );
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const { loadMoreData, hasMore, loadMore, resetLoadMore } = useSearchAndLoadMore(
    pendingRetailer,
    [],
    {
      itemsPerPage: 10,
      initialPage: 1,
    },
  );

  useFocusEffect(
    useCallback(() => {
      getPendingRetailer();
      return () => {
        resetLoadMore();
      };
    }, []),
  );

  const getPendingRetailer = async () => {
    try {
      setIsLoading(true);
      setIsApiCall(true);
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) {
        setIsLoading(false);
        return;
      }
      const params: OrderApprovalGetPendingRetailerParams = {
        dist_code: userDetails.default_dlr_code,
      };
      const res = await orderApprovalPendingRetailerUseCase.execute(params);
      setPendingRetailer(res.RetailerList || []);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleItemPress = (item: CCDistOrderApprovalPendingRetailerDetails) => {
    navigation.navigate('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.CCDistOrderApprovalDetails,
      params: {
        retailer: item,
        ccUnserviced: false,
      },
    });
  };

  const handleNewOrderPress = (oh_id: number) => {
    navigation.navigate('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.CCDistOrderCategoryList,
      params: {
        oh_id: oh_id,
        ccUnserviced: false,
      },
    });
  };

  return (
    <View style={styles.container}>
      <CustomPageHeader
        navigation={navigation}
        headerTitle={'Order Approval'}
        borderRadius={16}
      />
      {isLoading ? (
        <CustomShimmerEffect
          count={7}
          height={80}
          width="100%"
          borderRadius={8}
          customComponent={<CCDistOrderListShimmer />}
        />
      ) : (
        <CustomFlatList
          data={loadMoreData}
          renderItem={({ item }) => (
            <RetailerApprovalCard item={item} onPress={handleItemPress} />
          )}
          keyExtractor={(item, index) => index.toString()}
          contentContainerStyle={styles.listContainer}
          onEndReached={loadMore}
          onEndReachedThreshold={0.5}
          hasMore={hasMore}
          isApiCall={isApiCall}
          showsVerticalScrollIndicator={false}
          showShimmer={true}
          shimmerCount={1}
          shimmerHeight={100}
          shimmerWidth="100%"
          shimmerBorderRadius={10}
          shimmerComponent={<CCDistOrderListShimmer />}
        />
      )}

      <CustomFooter onPress={() => handleNewOrderPress(0)} title="NEW ORDER" />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  listContainer: { padding: 10, paddingBottom: 80 },
  cardContainer: {
    marginBottom: 6,
  },
  cardHeader: {
    padding: 12,
    borderRadius: 8,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  orderInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerIcon: {
    marginRight: 6,
  },
  orderId: {
    color: Colors.full_white,
    fontSize: 13,
    fontWeight: '600',
    fontFamily: Fonts.PoppinsMedium,
    lineHeight: 20,
  },
  cardBody: {
    padding: 10,
  },
  premiumStatsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.primary_shades_bg_5 + '08',
    borderRadius: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: Colors.primary_shades_bg_5 + '12',
  },
  premiumStatItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  premiumIconWrapper: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  premiumIconGradient: {
    width: '100%',
    height: '100%',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  premiumStatContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  premiumStatValue: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.textColor,
    fontFamily: Fonts.PoppinsBold,
    lineHeight: 20,
  },
  premiumStatLabel: {
    fontSize: 10,
    color: Colors.color_dark_gray,
    fontFamily: Fonts.PoppinsMedium,
    textTransform: 'uppercase',
    lineHeight: 18,
  },
  premiumDivider: {
    width: 1,
    height: '75%',
    backgroundColor: Colors.primary_shades_bg_5 + '20',
  },
  nextPageButton: {
    marginLeft: 8,
  },
  nextIconBackground: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.full_white + '20',
    borderWidth: 1,
    borderColor: Colors.full_white + '50',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardWrapper: {
    marginBottom: 16,
    position: 'relative',
  },
  card: {
    backgroundColor: Colors.full_white,
    borderRadius: 8,
    padding: 16,
    elevation: 2,
    shadowColor: Colors.textColor,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dealerName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#171515',
    flex: 1,
    fontFamily: Fonts.PoppinsMedium,
  },
  cartIcon: {
    marginLeft: 8,
    marginRight: 2,
  },
  orderCount: {
    fontSize: 15,
    color: Colors.primary_shades_bg_5,
    fontWeight: 'bold',
    fontFamily: Fonts.PoppinsMedium,
  },
  orderValueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  orderValueLabel: {
    fontSize: 11,
    color: Colors.textColor,
    marginRight: 6,
    fontFamily: Fonts.PoppinsMedium,
  },
  orderValue: {
    fontSize: 12,
    color: Colors.primary_shades_bg_5,
    fontWeight: 'bold',
    fontFamily: Fonts.PoppinsMedium,
  },
  cardOverlay: {
    position: 'absolute',
    right: 16,
    top: 16,
    backgroundColor: Colors.full_white,
    borderRadius: 16,
    padding: 4,
    elevation: 2,
  },
});

export default CCDistOrderApproval;
