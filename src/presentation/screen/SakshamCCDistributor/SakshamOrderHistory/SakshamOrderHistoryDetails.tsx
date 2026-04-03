import React, { useCallback, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import CustomInnerPageHeader from '../../../components/Header/CustomInnerPageHeader';
import { DistributorApplicableDealerItem } from '../../../../domain/entities/SakshamCCDistributor/DistributorApplicableDealerListResponse.entities';
import { DistGetListItem } from '../../../../domain/entities/SakshamCCDistributor/DistGetListResponse.entities';
import { useFocusEffect } from '@react-navigation/native';
import { IGetInvoiceDetailsParams } from '../../../../domain/repositories/ISakshamCreateInvoiceRepository';
import { SakshamCreateInvoiceRepository } from '../../../../infrastructure/repositories/SakshamCCDistributor/SakshamCreateInvoiceRepository';
import { GetInvoiceDetailsUseCase } from '../../../../domain/useCases/SakshamCCDistributor/GetInvoiceDetailsUseCase';
import { Colors } from '../../../theme/theme';
import CustomFlatList from '../../../components/CustomFlatList';
import { useSearchAndLoadMore } from '../../../hooks/useSearchAndLoadMore';
import { formatIndianCurrency } from '../../../utils/formatIndianCurrency';
import InvoiceHistoryDetailsShimmer, {
  CartItemShimmer,
  RetailerDetailsHeaderShimmer,
} from '../Components/SakshamInvoiceHistory/InvoiceHistoryDetailsShimmer';
import RetailerHeaderCard from '../Components/SakshamOrderHistory/RetailerHeaderCard';
import OrderHistoryCartItem from '../Components/SakshamOrderHistory/OrderHistoryCartItem';

interface CartItemWithTotal {
  item: any;
  nop: number;
  totalItemVal: number;
}

const SakshamOrderHistoryDetails = ({ navigation, route }: any) => {
  const {
    orderInfo,
    selectedDealer,
  }: {
    orderInfo: DistGetListItem;
    selectedDealer: DistributorApplicableDealerItem;
  } = route.params || {};

  const [isLoading, setIsLoading] = useState(true);
  const [allCartList, setAllCartList] = useState<CartItemWithTotal[]>([]);
  const [totalOrderValue, setTotalOrderValue] = useState(0);
  const [displayId, setDisplayId] = useState('');
  const sakshamCreateInvoiceRepository = new SakshamCreateInvoiceRepository();
  const getInvoiceDetailsUseCase = new GetInvoiceDetailsUseCase(
    sakshamCreateInvoiceRepository,
  );

  const {
    loadMoreData: cartList,
    hasMore,
    loadMore,
    resetLoadMore,
  } = useSearchAndLoadMore(allCartList, [], {
    itemsPerPage: 10,
    initialPage: 1,
    onlyLoadMore: true,
  });

  useFocusEffect(
    useCallback(() => {
      if (orderInfo && orderInfo.OhId) {
        getInvoiceDetails();
      }
      return () => {
        setAllCartList([]);
        setTotalOrderValue(0);
        resetLoadMore();
      };
    }, [orderInfo]),
  );

  const actualTotal = (
    skuDnp: number,
    skuNop: number,
    skuDiscountPercent: number,
    skuGstRate: number,
  ) => {
    const dnp = Number(skuDnp) || 0;
    const nop = Number(skuNop) || 0;
    const discountPercent = Number(skuDiscountPercent) || 0;
    const gstRate = Number(skuGstRate) || 0;

    const basePrice = dnp - discountPercent;
    const gstAmount = basePrice * (gstRate / 100);
    const totalPerUnit = basePrice + gstAmount;
    const total = nop * totalPerUnit;

    return isNaN(total) ? 0 : total;
  };

  const getInvoiceDetails = async () => {
    try {
      setIsLoading(true);
      const params: IGetInvoiceDetailsParams = {
        oh_id: orderInfo.OhId.toString(),
      };
      const res = await getInvoiceDetailsUseCase.execute(params);

      if (res && res.OrderDetails) {
        const cartItemsWithTotal: CartItemWithTotal[] = res.OrderDetails.map(
          (item: any) => {
            const nop = Number(item.OdNopRtlr || item.od_nop_rtlr || 0);
            const totalItemVal = actualTotal(
              Number(item.OdSkuDnp || item.od_sku_dnp || 0),
              nop,
              Number(
                item.OdSkuDiscountPercent || item.od_sku_discount_percent || 0,
              ),
              Number(item.OdSkuGstRate || item.od_sku_gst_rate || 0),
            );
            return {
              item,
              nop,
              totalItemVal,
            };
          },
        );

        const totalValue = cartItemsWithTotal.reduce(
          (sum, item) => sum + item.totalItemVal,
          0,
        );

        setAllCartList(cartItemsWithTotal);
        setTotalOrderValue(totalValue);
      }

      if (res && res.OrderHeader && res.OrderHeader.length > 0) {
        setDisplayId(res.OrderHeader[0].OhDisplayId || '');
      }
    } catch (error) {
      console.log('error ===> ', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.mainContainer}>
      <CustomInnerPageHeader
        navigation={navigation}
        headerTitle={displayId || 'Order History Details'}
        borderRadius={10}
      />

      <View style={styles.contentContainer}>
        {isLoading ? (
          <>
            <RetailerDetailsHeaderShimmer />
            <InvoiceHistoryDetailsShimmer />
          </>
        ) : (
          <>
            <RetailerHeaderCard
              dealerName={selectedDealer?.DealerName || ''}
              orderId={displayId}
            />
            <CustomFlatList
              data={cartList}
              renderItem={({ item }) => <OrderHistoryCartItem item={item} />}
              keyExtractor={(item, index) => index.toString()}
              contentContainerStyle={styles.listContainer}
              showsVerticalScrollIndicator={false}
              isApiCall={false}
              hasMore={hasMore}
              onEndReached={loadMore}
              showShimmer={true}
              shimmerComponent={<CartItemShimmer />}
              shimmerCount={1}
              shimmerHeight={120}
              shimmerBorderRadius={8}
            />
            {/* Footer with Total */}
            <LinearGradient
              colors={[Colors.GreenColor, Colors.color_dark_green]}
              style={styles.footerContainer}>
              <View style={styles.footerContent}>
                <Text style={styles.footerTotalValue}>
                  ₹{formatIndianCurrency(totalOrderValue)}
                </Text>
                <Text style={styles.footerTotalLabel}>
                  Total Ordered Amount (DNP - Discount + Tax)
                </Text>
              </View>
            </LinearGradient>
          </>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
  },
  contentContainer: {
    flex: 1,
  },
  listContainer: {
    padding: 10,
    paddingBottom: 120,
  },

  footerContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  footerContent: {
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 10,
    paddingBottom: 10,
  },
  footerTotalValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.full_white,
    marginBottom: 4,
  },
  footerTotalLabel: {
    fontSize: 14,
    color: Colors.full_white,
    textAlign: 'center',
  },
});

export default SakshamOrderHistoryDetails;
