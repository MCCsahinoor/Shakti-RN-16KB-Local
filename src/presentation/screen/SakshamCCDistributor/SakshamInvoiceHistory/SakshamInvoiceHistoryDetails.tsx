import React, { useCallback, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { SakshamInvoiceHistoryRepository } from '../../../../infrastructure/repositories/SakshamCCDistributor/SakshamInvoiceHistoryRepository';
import { IInvoiceGetDetailParams } from '../../../../domain/repositories/ISakshamInvoiceHistoryRepository';
import { GetInvoiceHistoryDetailsUseCase } from '../../../../domain/useCases/SakshamCCDistributor/GetInvoiceHistoryDetailsUseCase';
import { useFocusEffect } from '@react-navigation/native';
import CustomInnerPageHeader from '../../../components/Header/CustomInnerPageHeader';
import { Colors, Fonts } from '../../../theme/theme';
import { RetailerDetailsItem } from '../../../../domain/entities/SakshamCCDistributor/RetailerDetails.entities';
import { CartListItem } from '../../../../domain/entities/SakshamCCDistributor/CartList.entities';
import CustomFlatList from '../../../components/CustomFlatList';
import { useSearchAndLoadMore } from '../../../hooks/useSearchAndLoadMore';
import RetailerDetailsHeader from '../Components/SakshamInvoiceHistory/RetailerDetailsHeader';
import { formatIndianCurrency } from '../../../utils/formatIndianCurrency';
import InvoiceHistoryDetailsShimmer, {
  CartItemShimmer,
  RetailerDetailsHeaderShimmer,
} from '../Components/SakshamInvoiceHistory/InvoiceHistoryDetailsShimmer';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import CartItem from '../Components/SakshamInvoiceHistory/CartItem';

interface CartItemWithTotal {
  item: CartListItem;
  nop: number;
  totalItemVal: number;
}

const SakshamInvoiceHistoryDetails = ({
  navigation,
  route,
}: {
  navigation: any;
  route: any;
}) => {
  const { dealerKey, invoice }: { dealerKey: string; invoice: any } = route.params;
  const [isLoading, setIsLoading] = useState(true);
  const [allCartList, setAllCartList] = useState<CartItemWithTotal[]>([]);
  const [retailerDetails, setRetailerDetails] = useState<RetailerDetailsItem[]>(
    [],
  );
  const [totalOrderValue, setTotalOrderValue] = useState(0);
  const sakshamInvoiceHistoryRepository = new SakshamInvoiceHistoryRepository();
  const sakshamInvoiceHistoryDetailsUseCase =
    new GetInvoiceHistoryDetailsUseCase(sakshamInvoiceHistoryRepository);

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
      if (invoice && invoice.InvoiceId) {
        getInvoiceDetails();
      }
      return () => {
        setAllCartList([]);
        setRetailerDetails([]);
        setTotalOrderValue(0);
        resetLoadMore();
      };
    }, [invoice]),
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

  const getInvoiceDetails = async () => {
    try {
      setIsLoading(true);
      const params: IInvoiceGetDetailParams = {
        hdr_id: invoice.InvoiceId,
      };
      const res = await sakshamInvoiceHistoryDetailsUseCase.execute(params);
      console.log('sakshamInvoiceHistoryDetails ===> ', res);

      const cartItemsWithTotal: CartItemWithTotal[] = res.CartList.map(item => {
        const nop = item.IdNop;
        const totalItemVal = actualTotal(
          item.SkuDnp,
          item.IdNop,
          item.SkuDiscount,
          item.SkuGstRate,
        );
        return {
          item,
          nop,
          totalItemVal,
        };
      });

      const totalValue = cartItemsWithTotal.reduce(
        (sum, item) => sum + item.totalItemVal,
        0,
      );

      setAllCartList(cartItemsWithTotal);
      setRetailerDetails(res.RetailerDetails);
      setTotalOrderValue(totalValue);
    } catch (error) {
      console.log('error ===> ', error);
    } finally {
      setIsLoading(false);
    }
  };

  const renderRetailerDetails = () => {
    return <RetailerDetailsHeader retailerDetails={retailerDetails} />;
  };

  const renderCartItem = ({ item: cartItem }: { item: CartItemWithTotal }) => (
    <CartItem cartItem={cartItem} />
  );

  return (
    <View style={styles.mainContainer}>
      <CustomInnerPageHeader
        navigation={navigation}
        headerTitle={invoice.ih_invoice_display_id}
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
                  Total Ordered Value(DNP - Discount + Tax)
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
    paddingBottom: 120, // Extra padding for footer to prevent content overlap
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
  productIcon: {
    marginRight: 8,
    marginTop: 2,
  },
  skuDescription: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.primary_shades_bg_5,
    fontFamily: Fonts.PoppinsMedium,
    flex: 1,
    lineHeight: 18,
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
    bottom: 0, // Extend slightly below screen to eliminate gap
    left: 0,
    right: 0,
    borderTopRightRadius: 10,
    borderTopLeftRadius: 10,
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
  },
  footerTotalValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.full_white,
    marginBottom: 4,
  },
  footerTotalLabel: {
    fontSize: 12,
    color: Colors.full_white,
    textAlign: 'center',
  },
  shimmerContainer: {
    padding: 10,
  },
});

export default SakshamInvoiceHistoryDetails;
