import React, {useCallback, useState} from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {useDispatch} from 'react-redux';
import {SakshamInvoiceHistoryRepository} from '../../../../infrastructure/repositories/SakshamCCDistributor/SakshamInvoiceHistoryRepository';
import {IInvoiceGetDetailParams} from '../../../../domain/repositories/ISakshamInvoiceHistoryRepository';
import {useFocusEffect} from '@react-navigation/native';
import CustomInnerPageHeader from '../../../components/Header/CustomInnerPageHeader';
import {Colors, Fonts} from '../../../theme/theme';
import {RetailerDetailsItem} from '../../../../domain/entities/SakshamCCDistributor/RetailerDetails.entities';
import {CartListItem} from '../../../../domain/entities/SakshamCCDistributor/CartList.entities';
import CustomFlatList from '../../../components/CustomFlatList';
import {formatIndianCurrency} from '../../../utils/formatIndianCurrency';
import {InvoiceListItem} from '../../../../domain/entities/SakshamCCDistributor/InvoiceListResponse.entities';
import {SakshamUnservicedOrderRepository} from '../../../../infrastructure/repositories/SakshamCCDistributor/SakshamUnservicedOrderRepository';
import {SakshamInvoiceInsertUpdateUseCase} from '../../../../domain/useCases/SakshamCCDistributor/SakshamInvoiceInsertUpdateUseCase';
import OrderInfoCard from '../Components/SakshamUnservicedOrder/OrderInfoCard';
import Ionicons from 'react-native-vector-icons/Ionicons';
import SakshamInvoiceCartItem from '../Components/SakshamCreateInvoice/SakshamInvoiceCartItem';
import CustomButton from '../../../components/AllInputs/CustomButtons';
import InvoiceDetailsShimmer from '../Components/SakshamCreateInvoice/InvoiceDetailsShimmer';
import {CommonToastModel} from '../../../utils/ToastMessageModel';
import {
  showAlertWithCallbacks,
  hideAlert,
} from '../../../store/reducers/alertSlice';
import {AppDispatch} from '../../../store';
import {GetUserDetailsUseCase} from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import {AuthRepository} from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import {InvoiceGetDetailUseCase} from '../../../../domain/useCases/SakshamCCDistributor/InvoiceGetDetailUseCase';

// Interface for cart item with additional properties
interface ICartItem {
  SkuCode: string;
  SkuDescription: string;
  SkuDnp: number;
  SkuDiscount: number;
  SkuGstRate: number;
  IdNop: number;
  OrderNopStep: number;
  nop: number;
  totalItemVal: number;
}

const SakshamInvoiceDetails = ({
  navigation,
  route,
}: {
  navigation: any;
  route: any;
}) => {
  const dispatch = useDispatch<AppDispatch>();
  const {invoice}: {invoice: InvoiceListItem} = route.params;
  const [isLoading, setIsLoading] = useState(true);
  const [cart, setCart] = useState<ICartItem[]>([]); // for SakshamCart
  const [cartStatus, setCartStatus] = useState<string>('N');
  const [retailerDetails, setRetailerDetails] = useState<RetailerDetailsItem[]>(
    [],
  );
  const [totalOrderValue, setTotalOrderValue] = useState(0);
  const sakshamInvoiceHistoryRepository = new SakshamInvoiceHistoryRepository();
  const sakshamInvoiceDetailsUseCase = new InvoiceGetDetailUseCase(
    sakshamInvoiceHistoryRepository,
  );
  const sakshamUnservicedOrderRepository =
    new SakshamUnservicedOrderRepository();
  const sakshamInvoiceInsertUpdateUseCase =
    new SakshamInvoiceInsertUpdateUseCase(sakshamUnservicedOrderRepository);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);

  useFocusEffect(
    useCallback(() => {
      if (invoice && invoice.InvoiceId) {
        getInvoiceDetails();
      }
      return () => {
        setCart([]);
        setRetailerDetails([]);
        setTotalOrderValue(0);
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
      const res = await sakshamInvoiceDetailsUseCase.execute(params);
      console.log('res ==> ', res);
      const cartList = res.CartList;
      const retailerDetailsList = res.RetailerDetails;
      const cartArrayData: ICartItem[] = cartList.map((item: CartListItem) => ({
        SkuCode: item.SkuCode,
        SkuDescription: item.SkuDescription,
        SkuDnp: item.SkuDnp,
        SkuDiscount: item.SkuDiscount,
        SkuGstRate: item.SkuGstRate,
        IdNop: item.IdNop,
        OrderNopStep: item.OrderNopStep,
        nop: item.IdNop,
        totalItemVal: 0,
      }));
      setCart(cartArrayData);
      // Immediately calculate total value after setting cart
      let total = cartArrayData.reduce(
        (sum, item) =>
          sum +
          actualTotal(item.SkuDnp, item.nop, item.SkuDiscount, item.SkuGstRate),
        0,
      );
      setTotalOrderValue(total);
      setCartStatus(
        (retailerDetailsList &&
          retailerDetailsList[0] &&
          retailerDetailsList[0].ConfirmedYN) ||
          'N',
      );
      setRetailerDetails(retailerDetailsList);
    } catch (error) {
      console.log('error ===> ', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Cart logic handlers
  const updateCart = (newCart: ICartItem[]) => {
    setCart([...newCart]);
    let total = newCart.reduce(
      (sum, item) =>
        sum +
        actualTotal(item.SkuDnp, item.nop, item.SkuDiscount, item.SkuGstRate),
      0,
    );
    setTotalOrderValue(total);
  };

  const addItem = (item: ICartItem) => {
    let newCart = [...cart];
    let found = false;
    newCart = newCart.map(skudata => {
      if (skudata.SkuCode === item.SkuCode) {
        found = true;
        const newNop = skudata.nop + Number(skudata.OrderNopStep);
        return {
          ...skudata,
          nop: newNop,
          totalItemVal: Number(skudata.SkuDnp) * newNop,
        };
      }
      return skudata;
    });
    if (!found && item.nop + Number(item.OrderNopStep) === item.OrderNopStep) {
      newCart.push({
        ...item,
        nop: item.OrderNopStep,
        totalItemVal: Number(item.SkuDnp) * Number(item.OrderNopStep),
      });
    }
    newCart = newCart.filter(skudata => skudata.nop > 0);
    updateCart(newCart);
  };

  const removeItem = (item: ICartItem) => {
    let newCart = [...cart];
    newCart = newCart.map(skudata => {
      if (skudata.SkuCode === item.SkuCode) {
        const newNop = Math.max(0, skudata.nop - Number(skudata.OrderNopStep));
        return {
          ...skudata,
          nop: newNop,
          totalItemVal: Number(skudata.SkuDnp) * newNop,
        };
      }
      return skudata;
    });
    newCart = newCart.filter(skudata => skudata.nop > 0);
    updateCart(newCart);
  };

  const updateQuantity = (item: ICartItem, value: string) => {
    const newNop = Math.max(0, Number(value));
    let newCart = cart.map(skudata => {
      if (skudata.SkuCode === item.SkuCode) {
        return {
          ...skudata,
          nop: newNop,
          totalItemVal: Number(skudata.SkuDnp) * newNop,
        };
      }
      return skudata;
    });
    newCart = newCart.filter(skudata => skudata.nop > 0);
    updateCart(newCart);
  };

  const handleCheckout = async (
    flag: 'Y' | 'N',
    cart: ICartItem[],
    total: number,
  ) => {
    const userDetails = await getUserDetailsUseCase.execute();
    console.log('rtlr_code: ', retailerDetails);
    const Info: any = {};
    Info.hdr_id = 0;
    Info.dist_code = userDetails?.userId;
    Info.rtlr_code = retailerDetails[0]?.DealerCode || '';
    Info.invoice_id = invoice.InvoiceId;
    Info.confirmed_yn = flag;
    Info.invoice_entry_dtl = [];
    cart.forEach(item => {
      if (item.nop > 0) {
        Info.invoice_entry_dtl.push({
          id_sku_code: item.SkuCode,
          id_sku_dnp: item.SkuDnp,
          id_sku_discount_percent: item.SkuDiscount,
          id_sku_gst_rate: item.SkuGstRate,
          od_nop_rtlr: item.nop,
        });
      }
    });
    console.log('Info===> ', Info);
    // Show confirmation dialog
    if (flag === 'N') {
      dispatch(
        showAlertWithCallbacks({
          isVisible: true,
          headerText: 'ORDER ENTRY',
          subHeaderText: 'Are you sure to submit this order?',
          confirmActionButtonText: 'Yes',
          skipButtonText: 'Cancel',
          allowSkip: true,
          iconName: 'alert',
          onConfirm: () => {
            checkOutAPI(Info);
          },
          onSkip: () => {
            dispatch(hideAlert());
          },
        }) as any,
      );
    } else {
      dispatch(
        showAlertWithCallbacks({
          isVisible: true,
          headerText: 'ORDER CONFIRMATION',
          subHeaderText:
            'Once confirmed, no further changes will be allowed against this order. Are you sure to confirm this order?',
          confirmActionButtonText: 'Yes',
          skipButtonText: 'Cancel',
          allowSkip: true,
          iconName: 'alert',
          onConfirm: () => {
            checkOutAPI(Info);
          },
          onSkip: () => {
            dispatch(hideAlert());
          },
        }) as any,
      );
    }
  };

  const checkOutAPI = async (Info: any) => {
    try {
      setIsSubmitting(true);
      const params: any = {
        jsonstr: JSON.stringify(Info),
      };
      const res = await sakshamInvoiceInsertUpdateUseCase.execute(params);
      console.log('res===> ', res);
      if (res.ValidUserYN === 'Y') {
        if (res.NoOfRecord > 0) {
          CommonToastModel(
            'success',
            res.Msg || 'Invoice created successfully',
          );
          navigation.goBack();
        } else {
          CommonToastModel('error', res.Msg || 'Failed to create invoice');
        }
      } else {
        CommonToastModel('error', res.Msg || 'Invalid user');
      }
    } catch (error) {
      console.log('error===> ', error);
      setIsSubmitting(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <View style={styles.mainContainer}>
      <CustomInnerPageHeader
        navigation={navigation}
        headerTitle={'Invoice Details'}
        borderRadius={10}
      />

      {/* Order Info */}
      <OrderInfoCard
        orderId={invoice?.InvoiceDisplayId}
        orderDate={invoice?.InvoiceDate}
      />

      <View style={styles.contentContainer}>
        {isLoading ? (
          <>
            <InvoiceDetailsShimmer />
          </>
        ) : (
          <>
            <CustomFlatList
              data={cart}
              keyExtractor={item => item.SkuCode}
              contentContainerStyle={{paddingBottom: 120}}
              renderItem={({item}) => (
                <SakshamInvoiceCartItem
                  item={item}
                  addItem={addItem}
                  removeItem={removeItem}
                  updateQuantity={updateQuantity}
                />
              )}
            />
          </>
        )}
      </View>

      {cartStatus === 'N' && !isLoading && (
        <View
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: Colors.primary_tints_bg_10,
            paddingHorizontal: 12,
            paddingVertical: 10,
            flexDirection: 'column',
            gap: 8,
            borderTopLeftRadius: 16,
            borderTopRightRadius: 16,
          }}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 6,
            }}>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <Ionicons
                name="wallet-outline"
                size={18}
                color={Colors.primary_shades_bg_3}
                style={{marginRight: 6}}
              />
              <Text
                style={{
                  fontSize: 13,
                  color: Colors.primary_shades_bg_3,
                  fontFamily: Fonts.PoppinsMedium,
                  lineHeight: 18,
                }}>
                Total Ordered Value:
              </Text>
            </View>
            <Text
              style={{
                fontSize: 18,
                fontWeight: 'bold',
                color: Colors.primary_shades_bg_5,
                fontFamily: Fonts.PoppinsBold,
                letterSpacing: 0.2,
              }}>
              ₹{formatIndianCurrency(totalOrderValue)}
            </Text>
          </View>
          <View style={{flexDirection: 'row', gap: 10}}>
            <View style={{flex: 1}}>
              <CustomButton
                title="CONFIRM"
                onPress={() => handleCheckout('Y', cart, totalOrderValue)}
                isAPICall={false}
                disabled={false}
                radius={10}
                fontSize={15}
                paddingVertical={14}
                paddingHorizontal={0}
                type="Raised"
                bgColor={Colors.color_dark_red}
                fontFamily={Fonts.PoppinsBold}
              />
            </View>
            <View style={{flex: 1}}>
              <CustomButton
                title="SUBMIT"
                onPress={() => handleCheckout('N', cart, totalOrderValue)}
                isAPICall={false}
                disabled={false}
                radius={10}
                fontSize={15}
                paddingVertical={14}
                paddingHorizontal={0}
                type="Raised"
                bgColor={Colors.GreenColor}
                fontFamily={Fonts.PoppinsBold}
              />
            </View>
          </View>
        </View>
      )}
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
    fontSize: 12,
    color: Colors.textColor,
    fontFamily: Fonts.PoppinsMedium,
    marginRight: 4,
  },
  skuCode: {
    fontSize: 12,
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
    fontSize: 12,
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
    fontSize: 12,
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
    fontSize: 11,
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
    fontSize: 16,
    fontWeight: '700',
    color: Colors.primary_shades_bg_5,
    fontFamily: Fonts.PoppinsBold,
  },
  totalContainer: {
    alignItems: 'center',
  },
  totalLabel: {
    fontSize: 11,
    color: Colors.textColor,
    fontFamily: Fonts.PoppinsMedium,
    marginBottom: 4,
  },
  totalValue: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.primary_shades_bg_5,
    fontFamily: Fonts.PoppinsBold,
  },
  footerContainer: {
    position: 'absolute',
    bottom: -10, // Extend slightly below screen to eliminate gap
    left: 0,
    right: 0,
    backgroundColor: '#6c757d',
    paddingVertical: 16,
    paddingHorizontal: 20,
    paddingBottom: 30, // Extra bottom padding to account for safe area and extension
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
  },
  footerTotalValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.full_white,
    marginBottom: 4,
  },
  footerTotalLabel: {
    fontSize: 14,
    color: Colors.full_white,
    textAlign: 'center',
  },
  shimmerContainer: {
    padding: 10,
  },
  invoiceHeaderContainer: {
    margin: 5,
  },
});

export default SakshamInvoiceDetails;
