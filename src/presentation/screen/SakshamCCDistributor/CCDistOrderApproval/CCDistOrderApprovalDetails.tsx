import React, { useCallback, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { CCDistOrderApprovalRepository } from '../../../../infrastructure/repositories/SakshamCCDistributor/CCDistOrderApprovalRepository';
import { OrderApprovalGetPendingListParams } from '../../../../domain/repositories/ICCDistOrderApprovalRepository';
import { GetUserDetailsUseCase } from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import { AuthRepository } from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import { useFocusEffect } from '@react-navigation/native';
import { OrderApprovalPendingListUseCase } from '../../../../domain/useCases/SakshamCCDistributor/OrderApprovalPendingListUseCase';
import { OrderApprovalPaymentTypeEntity } from '../../../../domain/entities/SakshamCCDistributor/OrderApprovalPaymentTypeEntity.entities';
import { OrderApprovalPendingListEntity } from '../../../../domain/entities/SakshamCCDistributor/OrderApprovalPendingListEntity.entities';
import CustomInnerPageHeader from '../../../components/Header/CustomInnerPageHeader';
import CustomCards from '../../../components/CustomCards';
import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import { Colors, Fonts } from '../../../theme/theme';
import { COMMON_APP_ROUTE_NAME } from '../../../routes/CommonAppRoutes';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import CustomFlatList from '../../../components/CustomFlatList';
import { useSearchAndLoadMore } from '../../../hooks/useSearchAndLoadMore';
import CustomFooter from '../../../components/CustomFooter';
import DealerInfoCard from '../Components/CCDistOrderApproval/DealerInfoCard';

const CCDistOrderApprovalDetails = ({ navigation, route }: any) => {
  const { retailer, ccUnserviced } = route.params || {};
  const [isLoading, setIsLoading] = useState(true);
  const [isApiCall, setIsApiCall] = useState(false);
  const [orderApprovalPendingList, setOrderApprovalPendingList] = useState<
    OrderApprovalPendingListEntity[]
  >([]);
  const [orderApprovalPaymentType, setOrderApprovalPaymentType] = useState<
    OrderApprovalPaymentTypeEntity[]
  >([]);
  const ccDistributorOrderApprovalRepository =
    new CCDistOrderApprovalRepository();
  const orderApprovalGetPendingListUseCase =
    new OrderApprovalPendingListUseCase(ccDistributorOrderApprovalRepository);
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);

  const { loadMoreData, hasMore, loadMore, resetLoadMore } = useSearchAndLoadMore(
    orderApprovalPendingList,
    [],
    {
      itemsPerPage: 10,
      initialPage: 1,
      onlyLoadMore: true,
    },
  );

  useFocusEffect(
    useCallback(() => {
      fetchOrderApprovalPendingList();
      resetLoadMore();
    }, []),
  );

  const fetchOrderApprovalPendingList = async () => {
    try {
      setIsApiCall(true);
      setIsLoading(true);
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) {
        return;
      }
      const params: OrderApprovalGetPendingListParams = {
        dist_code: userDetails.default_dlr_code,
        sd_id: retailer.SdId.toString(),
      };
      const res = await orderApprovalGetPendingListUseCase.execute(params);
      setOrderApprovalPendingList(res.PendingList || []);
      setOrderApprovalPaymentType(res.PaymentType || []);
    } catch (error) {
      console.log('error: ', error);
    } finally {
      setIsLoading(false);
    }
  };

  const OrderApprovalCard = ({
    item,
  }: {
    item: OrderApprovalPendingListEntity;
  }) => {
    return (
      <TouchableOpacity
        activeOpacity={0.85}
        onPress={() => GoToOrderApproveReject(item.OhId)}
        style={{ flex: 1, paddingBottom: 10 }}>
        <CustomCards>
          <View style={styles.orderCardRow}>
            <FontAwesome5
              name="receipt"
              size={16}
              color={Colors.primary_shades_bg_5}
              style={styles.orderIcon}
            />
            <Text style={styles.orderId} numberOfLines={1}>
              {item.OhDisplayId}
            </Text>
            <View style={styles.orderDateButton}>
              <Ionicons
                name="calendar"
                size={14}
                color={Colors.primary_shades_bg_5}
              />
              <Text style={styles.orderDateText} numberOfLines={1}>
                {item.OhConfirmedOn || '-'}
              </Text>
            </View>
            <View style={styles.nextIconBackground}>
              <Ionicons
                name="arrow-redo-outline"
                size={20}
                color={Colors.primary_shades_bg_5}
              />
            </View>
          </View>
        </CustomCards>
      </TouchableOpacity>
    );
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

  const GoToOrderApproveReject = (oh_id: number) => {
    navigation.navigate('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.CCDistOrderApproveReject,
      params: {
        oh_id: oh_id,
        isOrderHistory: false,
      },
    });
  };

  return (
    <>
      <View style={styles.container}>
        <CustomInnerPageHeader
          navigation={navigation}
          headerTitle={'Order Approval Details'}
          borderRadius={16}
        />
        {isLoading ? (
          <View style={styles.section}>
            <CustomShimmerEffect
              count={12}
              height={50}
              width={'100%'}
              borderRadius={10}
            />
          </View>
        ) : (
          <>
            <View style={styles.headerSection}>
              <DealerInfoCard dealerName={retailer?.DealerName || '-'} />
            </View>
            <View style={styles.section}>
              <CustomFlatList
                data={loadMoreData}
                renderItem={OrderApprovalCard}
                keyExtractor={(item, index) => item.OhId.toString() + index}
                contentContainerStyle={styles.listContainer}
                onEndReached={loadMore}
                onEndReachedThreshold={0.5}
                isApiCall={isApiCall}
                hasMore={hasMore}
                showShimmer={false}
              />
            </View>
          </>
        )}
      </View>
      <CustomFooter onPress={() => handleNewOrderPress(0)} title="NEW ORDER" />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerSection: {
    paddingHorizontal: 5,
    marginTop: 5,
  },
  section: {
    paddingHorizontal: 10,
    marginTop: 10,
  },
  listContainer: {
    paddingBottom: 16,
  },
  cardContainer: {
    marginBottom: 0,
  },
  orderCardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 10,
  },
  orderIcon: {
    marginRight: 8,
  },
  orderId: {
    color: Colors.textColor,
    fontSize: 12,
    fontFamily: Fonts.PoppinsSemiBold,
    flex: 1,
    lineHeight: 18,
    letterSpacing: 0.1,
    textAlign: 'left',
    marginRight: 8,
  },
  orderDateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary_tints_bg_10,
    borderRadius: 12,
    paddingVertical: 2,
    paddingHorizontal: 8,
    borderWidth: 1,
    borderColor: Colors.primary_shades_bg_5,
    minWidth: 70,
    justifyContent: 'center',
  },
  orderDateText: {
    fontSize: 10,
    color: Colors.primary_shades_bg_5,
    fontFamily: Fonts.PoppinsMedium,
    marginLeft: 4,
    letterSpacing: 0.1,
    maxWidth: 80,
    lineHeight: 16,
  },
  nextIconBackground: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.primary_shades_bg_5 + '20',
    borderWidth: 1,
    borderColor: Colors.primary_shades_bg_5 + '50',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.primary_tints_bg_10,
    marginLeft: 8,
    marginRight: 8,
  },
  noDataContainer: {
    alignItems: 'center',
    marginTop: 24,
  },
  noDataText: {
    color: Colors.color_dark_gray,
    fontSize: 12,
    fontFamily: Fonts.PoppinsMedium,
  },
});

export default CCDistOrderApprovalDetails;
