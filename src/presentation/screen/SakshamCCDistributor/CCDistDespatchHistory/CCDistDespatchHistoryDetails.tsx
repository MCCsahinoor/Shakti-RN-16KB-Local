import React, { useCallback, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { CCDistDespatchHistoryRepository } from '../../../../infrastructure/repositories/SakshamCCDistributor/CCDistDespatchHistoryRepository';
import { IDespatchGetDetailParams } from '../../../../domain/repositories/ICCDistDespatchHistoryRepository';
import { DespatchGetDetailUseCase } from '../../../../domain/useCases/SakshamCCDistributor/DespatchGetDetailUseCase';
import { useFocusEffect } from '@react-navigation/native';
import CustomInnerPageHeader from '../../../components/Header/CustomInnerPageHeader';
import { Colors, Fonts } from '../../../theme/theme';
import CustomFlatList from '../../../components/CustomFlatList';
import { useSearchAndLoadMore } from '../../../hooks/useSearchAndLoadMore';
import RetailerDetailsHeaderCCDist from '../Components/CCDistDespatchHistory/RetailerDetailsHeaderCCDist';
import { formatIndianCurrency } from '../../../utils/formatIndianCurrency';
import InvoiceHistoryDetailsShimmer, {
  CartItemShimmer,
  RetailerDetailsHeaderShimmer,
} from '../Components/SakshamInvoiceHistory/InvoiceHistoryDetailsShimmer';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import CartItemCCDist from '../Components/CCDistDespatchHistory/CartItemCCDist';
import { CCDistDespatchHistoryItem } from '../../../../domain/entities/SakshamCCDistributor/CCDistDespatchHistoryResponse.entities';
import { CCDistDespatchRetailerDetailsItem } from '../../../../domain/entities/SakshamCCDistributor/CCDistDespatchRetailerDetails.entities';
import { CCDistDespatchCartListItem } from '../../../../domain/entities/SakshamCCDistributor/CCDistDespatchCartList.entities';
import { CCDistDespatchDetailResponse } from '../../../../domain/entities/SakshamCCDistributor/CCDistDespatchDetailResponse.entities';

interface CartItemWithTotal {
  item: CCDistDespatchCartListItem;
  nop: number;
  totalItemVal: number;
}

const CCDistDespatchHistoryDetails = ({
  navigation,
  route,
}: {
  navigation: any;
  route: any;
}) => {
  const {
    dealerKey,
    despatch,
  }: { dealerKey: string; despatch: CCDistDespatchHistoryItem } = route.params;
  const [isLoading, setIsLoading] = useState(true);
  const [isApiCall, setIsApiCall] = useState(false);
  const [allCartList, setAllCartList] = useState<CartItemWithTotal[]>([]);
  const [retailerDetails, setRetailerDetails] = useState<
    CCDistDespatchRetailerDetailsItem[]
  >([]);
  const [totalOrderValue, setTotalOrderValue] = useState(0);
  const ccDistDespatchHistoryRepository = new CCDistDespatchHistoryRepository();
  const despatchGetDetailUseCase = new DespatchGetDetailUseCase(
    ccDistDespatchHistoryRepository,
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
      if (despatch && despatch.IhInvoiceId) {
        getDespatchDetails();
      }
      return () => {
        setAllCartList([]);
        setRetailerDetails([]);
        setTotalOrderValue(0);
        resetLoadMore();
      };
    }, [despatch]),
  );

  const actualTotal = (
    skuDnp: number,
    skuNop: number,
    skuDiscountAmt: number,
    skuGstRate: number,
  ) => {
    return (
      Number(skuNop) *
      (Number(skuDnp) -
        Number(skuDiscountAmt) +
        (Number(skuDnp) - Number(skuDiscountAmt)) * (Number(skuGstRate) / 100))
    );
  };

  const getDespatchDetails = async () => {
    try {
      setIsApiCall(true);
      setIsLoading(true);
      const params: IDespatchGetDetailParams = {
        hdr_id: String(despatch.IhInvoiceId),
        url: '',
      };
      const res: CCDistDespatchDetailResponse =
        await despatchGetDetailUseCase.execute(params);
      console.log('res ===> ', res);
      const cartItemsWithTotal: CartItemWithTotal[] = res.cartList.map(
        (item: CCDistDespatchCartListItem) => {
          const nop = item.IdNop;
          const totalItemVal = actualTotal(
            item.SkuDnp,
            item.IdNop,
            item.SkuDisc,
            item.SkuGstRate,
          );
          return {
            item,
            nop,
            totalItemVal,
          };
        },
      );
      const retailerDetailsList: CCDistDespatchRetailerDetailsItem[] =
        res.retailerDetails;
      const totalValue = cartItemsWithTotal.reduce(
        (sum, item) => sum + item.totalItemVal,
        0,
      );
      setAllCartList(cartItemsWithTotal);
      setRetailerDetails(retailerDetailsList);
      setTotalOrderValue(totalValue);
      // console.log('res ===> ', res);
    } catch (error) {
      console.log('error ===> ', error);
    } finally {
      setIsLoading(false);
    }
  };

  const renderRetailerDetails = () => {
    return <RetailerDetailsHeaderCCDist retailerDetails={retailerDetails} />;
  };

  const renderCartItem = ({ item: cartItem }: { item: CartItemWithTotal }) => (
    <CartItemCCDist cartItem={cartItem} />
  );

  return (
    <View style={styles.mainContainer}>
      <CustomInnerPageHeader
        navigation={navigation}
        headerTitle={despatch.IhInvoiceDisplayId}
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
            {renderRetailerDetails()}
            <CustomFlatList
              data={cartList}
              renderItem={renderCartItem}
              keyExtractor={(item, index) => index.toString()}
              contentContainerStyle={styles.listContainer}
              showsVerticalScrollIndicator={false}
              isApiCall={isApiCall}
              hasMore={hasMore}
              onEndReached={loadMore}
              showShimmer={true}
              shimmerComponent={<CartItemShimmer />}
              shimmerCount={1}
              shimmerHeight={120}
              shimmerBorderRadius={8}
            />
            {/* Footer with Total */}
            <View style={styles.footerContainer}>
              <LinearGradient
                colors={[Colors.GreenColor, Colors.color_dark_green]}
                style={styles.footerGradient}>
                <View style={styles.footerContent}>
                  <Text style={styles.footerTotalValue}>
                    ₹{formatIndianCurrency(totalOrderValue)}
                  </Text>
                  <Text style={styles.footerTotalLabel}>
                    Total Ordered Value(DNP - Discount + Tax)
                  </Text>
                </View>
              </LinearGradient>
            </View>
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
  cartItemWrapper: {
    marginBottom: 12,
  },
  cartItemContainer: {
    padding: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  leftSection: {
    flex: 1,
    marginRight: 16,
  },
  productHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  skuDescription: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.primary_shades_bg_5,
    fontFamily: Fonts.PoppinsMedium,
    flex: 1,
    lineHeight: 20,
  },
  productDetails: {
    marginLeft: 24, // Align with text after icon
  },
  skuInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  skuCodeLabel: {
    fontSize: 10,
    color: Colors.textColor,
    fontFamily: Fonts.PoppinsMedium,
    marginRight: 4,
  },
  skuCode: {
    fontSize: 10,
    color: Colors.primary_shades_bg_3,
    fontFamily: Fonts.PoppinsMedium,
    fontWeight: '500',
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  priceInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  priceLabel: {
    fontSize: 10,
    color: Colors.textColor,
    fontFamily: Fonts.PoppinsMedium,
    marginRight: 4,
  },
  priceValue: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.GreenColor,
    fontFamily: Fonts.PoppinsMedium,
  },
  gstInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  gstLabel: {
    fontSize: 10,
    color: Colors.textColor,
    fontFamily: Fonts.PoppinsMedium,
    marginRight: 4,
  },
  gstValue: {
    fontSize: 10,
    fontWeight: '500',
    color: Colors.primary_shades_bg,
    fontFamily: Fonts.PoppinsMedium,
  },
  rightSection: {
    alignItems: 'flex-end',
    minWidth: 80,
  },
  quantityContainer: {
    alignItems: 'center',
    marginBottom: 16,
  },
  quantityLabel: {
    fontSize: 9,
    color: Colors.textColor,
    fontFamily: Fonts.PoppinsMedium,
    marginBottom: 4,
  },
  quantityBox: {
    backgroundColor: Colors.primary_shades_bg_5 + '15',
    borderWidth: 1,
    borderColor: Colors.primary_shades_bg_5 + '30',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    minWidth: 50,
    alignItems: 'center',
  },
  quantityValue: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.primary_shades_bg_5,
    fontFamily: Fonts.PoppinsBold,
  },
  totalContainer: {
    alignItems: 'center',
  },
  totalLabel: {
    fontSize: 9,
    color: Colors.textColor,
    fontFamily: Fonts.PoppinsMedium,
    marginBottom: 4,
  },
  totalValue: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.primary_shades_bg_5,
    fontFamily: Fonts.PoppinsBold,
  },
  footerContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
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
    paddingHorizontal: 20,
    paddingBottom: 10,
  },
  footerTotalValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.full_white,
    marginBottom: 2,
  },
  footerTotalLabel: {
    fontSize: 12,
    color: Colors.full_white,
    textAlign: 'center',
  },
  headerBox: {
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.primary_shades_bg_5 + '30',
    borderRadius: 8,
    marginBottom: 16,
  },
  dealerName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.primary_shades_bg_5,
    fontFamily: Fonts.PoppinsMedium,
    marginBottom: 4,
  },
  invoiceId: {
    fontSize: 12,
    color: Colors.primary_shades_bg_3,
    fontFamily: Fonts.PoppinsMedium,
  },
  retailerCode: {
    fontSize: 12,
    color: Colors.primary_shades_bg_3,
    fontFamily: Fonts.PoppinsMedium,
  },
  footerGradient: {
    flex: 1,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
});

export default CCDistDespatchHistoryDetails;
