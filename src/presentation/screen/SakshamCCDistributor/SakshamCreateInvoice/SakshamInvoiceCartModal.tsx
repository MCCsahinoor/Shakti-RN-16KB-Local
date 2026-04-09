import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import CustomFullPageModal from '../../../components/CustomFullPageModal';
import CustomCards from '../../../components/CustomCards';
import CustomButton from '../../../components/AllInputs/CustomButtons';
import { Colors, Fonts } from '../../../theme/theme';
import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import { BillingInfoRetailerItem } from '../../../../domain/entities/SakshamCCDistributor/BillingInfoRetailerListResponse.entities';
import { DistributorListItem } from '../../../../domain/entities/SakshamCCDistributor/DistributorListResponse.entities';
import { formatIndianCurrency } from '../../../utils/formatIndianCurrency';
import { CommonToastModel } from '../../../utils/ToastMessageModel';
import { SakshamCreateInvoiceRepository } from '../../../../infrastructure/repositories/SakshamCCDistributor/SakshamCreateInvoiceRepository';
import { OrderConfirmationSakshamUseCase } from '../../../../domain/useCases/SakshamCCDistributor/OrderConfirmationSakshamUseCase';
import { DistOrderInsertUseCase } from '../../../../domain/useCases/SakshamCCDistributor/DistOrderInsertUseCase';
import { RetailerInsertUpdateUseCase } from '../../../../domain/useCases/SakshamCCDistributor/RetailerInsertUpdateUseCase';
import { GetInvoiceDetailsUseCase } from '../../../../domain/useCases/SakshamCCDistributor/GetInvoiceDetailsUseCase';
import { InvoiceCartItem } from './SakshamInvoiceEntry';
import { UnservicedInvoiceCartItem } from './SakshamUnservicedInvoiceEntry';
import { GetUserDetailsUseCase } from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import { AuthRepository } from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '../../../store';
import {
  showAlertWithCallbacks,
  hideAlert,
} from '../../../store/reducers/alertSlice';
import CustomSubmitModal from '../../../components/CustomSubmitModal';

interface CartItem {
  Stk?: number;
  StkGood?: string;
  ListRetailerOrderSkuSearchVr1Model?: any | null;
  ListRetailerOrderSkuSearchNewModel?: any | null;
  nop: number;
  totalItemVal: number;
  SkuCode: string;
  SkuDesc: string;
  SkuDnp: number;
  SkuMrp: number | null;
  OrderNopStep: number;
  SkuGstRate: number;
  SkuDiscountAmt: number;
}

interface SakshamInvoiceCartModalProps {
  visible: boolean;
  onClose: () => void;
  cartArray: InvoiceCartItem[] | UnservicedInvoiceCartItem[];
  totalOrderValue: number;
  retailer: BillingInfoRetailerItem | any;
  distributor: DistributorListItem;
  navigation: any;
  onCartUpdate?: (
    updatedCart: InvoiceCartItem[] | UnservicedInvoiceCartItem[],
  ) => void;
  unservicedInvoice: boolean;
  selectedOrderStatus?: string;
  selectedOrderId?: string;
  onOrderSuccess?: () => void;
}

const SakshamInvoiceCartModal: React.FC<SakshamInvoiceCartModalProps> = ({
  visible,
  onClose,
  cartArray,
  totalOrderValue,
  retailer,
  distributor,
  navigation,
  onCartUpdate,
  unservicedInvoice,
  onOrderSuccess,
  selectedOrderStatus,
  selectedOrderId,
}) => {
  const [cartItems, setCartItems] = useState<CartItem[]>(cartArray);
  const [totalValue, setTotalValue] = useState(totalOrderValue);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isConfirming, setIsConfirming] = useState(false);
  const [orderStatus, setOrderStatus] = useState('Unconfirmed');
  const [orderId, setOrderId] = useState('0');
  const dispatch = useDispatch<AppDispatch>();

  const createInvoiceRepository = new SakshamCreateInvoiceRepository();
  const orderConfirmationSakshamUseCase = new OrderConfirmationSakshamUseCase(
    createInvoiceRepository,
  );
  const distOrderInsertUseCase = new DistOrderInsertUseCase(
    createInvoiceRepository,
  );
  const retailerInsertUpdateUseCase = new RetailerInsertUpdateUseCase(
    createInvoiceRepository,
  );
  const getInvoiceDetailsUseCase = new GetInvoiceDetailsUseCase(
    createInvoiceRepository,
  );
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);

  useEffect(() => {
    if (selectedOrderStatus) {
      setOrderStatus(selectedOrderStatus);
    } else {
      setOrderStatus('Unconfirmed');
    }
    if (selectedOrderId) {
      setOrderId(selectedOrderId);
    } else {
      setOrderId('0');
    }
    setCartItems(cartArray);
    setTotalValue(totalOrderValue);
  }, [cartArray, totalOrderValue]);

  //   const getInvoiceDetails = async () => {
  //     try {
  //       setIsLoading(true);
  //       const params = {
  //         oh_id: orderId,
  //       };
  //       const response = await getInvoiceDetailsUseCase.execute(params);
  //       console.log(response);
  //     } catch (error) {
  //       console.log(error);
  //     } finally {
  //       setIsLoading(false);
  //     }
  //   };

  const actualTotal = (
    sku_dnp: number,
    sku_nop: number,
    sku_gst_rate: number,
    sku_discount_amt: number,
  ) => {
    return (
      Number(sku_nop) *
      (Number(sku_dnp) -
        Number(sku_discount_amt) +
        (Number(sku_dnp) - Number(sku_discount_amt)) *
        (Number(sku_gst_rate) / 100))
    );
  };

  const addItem = (item: CartItem) => {
    const updatedCartItems = cartItems.map(cartItem => {
      if (cartItem.SkuCode === item.SkuCode) {
        const newNop = item.nop + Number(item.OrderNopStep);
        const newTotalItemVal = (Number(item.SkuDnp) * Number(newNop)).toFixed(
          2,
        );
        return Object.assign(cartItem, {
          nop: newNop,
          totalItemVal: parseFloat(newTotalItemVal),
        }) as CartItem;
      }
      return cartItem;
    });

    setCartItems(updatedCartItems);
    updateTotalValue(updatedCartItems);
  };

  const removeItem = (item: CartItem) => {
    if (item.nop === 0) {
      return false;
    }

    const updatedCartItems = cartItems.map(cartItem => {
      if (cartItem.SkuCode === item.SkuCode) {
        const newNop = Math.max(0, item.nop - Number(item.OrderNopStep));
        const newTotalItemVal = (Number(item.SkuDnp) * Number(newNop)).toFixed(
          2,
        );
        return Object.assign(cartItem, {
          nop: newNop,
          totalItemVal: parseFloat(newTotalItemVal),
        }) as CartItem;
      }
      return cartItem;
    });

    setCartItems(updatedCartItems);
    updateTotalValue(updatedCartItems);
  };

  const skuChange = (item: CartItem, newNop: string) => {
    const nopValue = Number(newNop) || 0;

    if (nopValue < 0) {
      const updatedCartItems = cartItems.map(cartItem => {
        if (cartItem.SkuCode === item.SkuCode) {
          return Object.assign(cartItem, {
            nop: 0,
            totalItemVal: 0,
          }) as CartItem;
        }
        return cartItem;
      });
      setCartItems(updatedCartItems);
      updateTotalValue(updatedCartItems);
      return;
    }

    if (nopValue > 0) {
      if (nopValue % item.OrderNopStep !== 0) {
        dispatch(
          showAlertWithCallbacks({
            isVisible: true,
            headerText: item.SkuDesc,
            subHeaderText: `Please enter multiply of- ${item.OrderNopStep}`,
            confirmActionButtonText: 'Yes, proceed!',
            skipButtonText: 'Cancel',
            allowSkip: true,
            iconName: 'alert',
            onConfirm: () => {
              const updatedCartItems = cartItems.map(cartItem => {
                if (cartItem.SkuCode === item.SkuCode) {
                  const newTotalItemVal = (
                    Number(item.SkuDnp) * Number(item.OrderNopStep)
                  ).toFixed(2);
                  return Object.assign(cartItem, {
                    nop: Number(item.OrderNopStep),
                    totalItemVal: parseFloat(newTotalItemVal),
                  }) as CartItem;
                }
                return cartItem;
              });
              setCartItems(updatedCartItems);
              updateTotalValue(updatedCartItems);
              dispatch(hideAlert());
            },
            onSkip: () => {
              dispatch(hideAlert());
            },
          }) as any,
        );
        return;
      }
    }

    const updatedCartItems = cartItems.map(cartItem => {
      if (cartItem.SkuCode === item.SkuCode) {
        const newTotalItemVal = (
          Number(item.SkuDnp) * Number(nopValue)
        ).toFixed(2);
        return Object.assign(cartItem, {
          nop: nopValue,
          totalItemVal: parseFloat(newTotalItemVal),
        }) as CartItem;
      }
      return cartItem;
    });

    setCartItems(updatedCartItems);
    updateTotalValue(updatedCartItems);
  };

  const updateTotalValue = (updatedCartItems: CartItem[]) => {
    let total = 0;
    updatedCartItems.forEach(item => {
      total += actualTotal(
        item.SkuDnp,
        item.nop,
        item.SkuGstRate,
        item.SkuDiscountAmt,
      );
    });
    setTotalValue(total);
  };

  const checkOutPopUp = async () => {
    dispatch(
      showAlertWithCallbacks({
        isVisible: true,
        headerText: 'ORDER ENTRY',
        subHeaderText: 'Are you sure to submit this order?',
        confirmActionButtonText: 'Yes, proceed!',
        skipButtonText: 'Cancel',
        allowSkip: true,
        iconName: 'alert',
        onConfirm: async () => {
          await submitOrder();
          dispatch(hideAlert());
        },
        onSkip: () => {
          dispatch(hideAlert());
        },
      }) as any,
    );
  };

  const submitOrder = async () => {
    try {
      setIsSubmitting(true);
      const orderInfo = {
        oh_id: orderId,
        oh_display_id: '',
        oh_depot: distributor?.DepotCode || '',
        oh_dist_code: distributor?.DistributorCode || '',
        oh_rtlr_code: retailer?.DealerCode || retailer?.dealer_code || '',
        retailer_entry_dtl: cartItems
          .filter(item => item.nop > 0)
          .map(item => ({
            od_sku_code: item.SkuCode || '',
            od_sku_dnp: item.SkuDnp || 0,
            od_sku_mrp: item.SkuMrp || 0,
            od_sku_discount_percent: item.SkuDiscountAmt || 0,
            od_sku_gst_rate: item.SkuGstRate || 0,
            od_nop_rtlr: item.nop || 0,
          })),
      };
      console.log('ORDER ENTRY JSON: ', orderInfo);
      const userDetails = await getUserDetailsUseCase.execute();
      let response;
      if (userDetails?.userGroupCode === 'DIST') {
        response = await distOrderInsertUseCase.execute({
          jsonstr: JSON.stringify(orderInfo),
        });
      } else {
        response = await retailerInsertUpdateUseCase.execute({
          jsonstr: JSON.stringify(orderInfo),
        });
      }
      if (response?.ValidUserYN === 'Y') {
        if (response?.NoOfRecord > 0) {
          CommonToastModel(
            'success',
            response.Msg || 'Order submitted successfully!',
            5000,
          );
          // Close modal and call success callback
          if (onCartUpdate) {
            onCartUpdate(
              cartItems.filter(item => item.nop > 0) as
              | InvoiceCartItem[]
              | UnservicedInvoiceCartItem[],
            );
          }
          onClose();
          // Call the success callback to let parent handle navigation
          if (onOrderSuccess) {
            setTimeout(() => {
              onOrderSuccess();
            }, 300);
          }
          setIsSubmitting(false);
        } else {
          setIsSubmitting(false);
          CommonToastModel(
            'error',
            response.Msg || 'Order submission failed',
            5000,
          );
        }
      } else {
        setIsSubmitting(false);
        CommonToastModel('error', response.Msg || 'Invalid user', 5000);
      }
      dispatch(hideAlert());
    } catch (error) {
      dispatch(hideAlert());
      setIsSubmitting(false);
      console.log('Error submitting order:', error);
    } finally {
      dispatch(hideAlert());
      setIsSubmitting(false);
    }
  };

  const orderConfirmation = () => {
    dispatch(
      showAlertWithCallbacks({
        isVisible: true,
        headerText: 'Order Confirmation',
        subHeaderText:
          'Once confirmed, no further changes will be allowed against this order. Are you sure to confirm this order?',
        confirmActionButtonText: 'YES',
        skipButtonText: 'Cancel',
        allowSkip: true,
        iconName: 'alert',
        onConfirm: async () => {
          await orderConfirmationAPI();
          dispatch(hideAlert());
        },
        onSkip: () => {
          dispatch(hideAlert());
        },
      }) as any,
    );
  };

  const orderConfirmationAPI = async () => {
    try {
      setIsConfirming(true);
      const response = await orderConfirmationSakshamUseCase.execute({
        oh_id: orderId,
      });
      if (response?.ValidUserYN === 'Y') {
        if (response?.NoOfRecord > 0) {
          CommonToastModel(
            'success',
            response.Msg || 'Order confirmed successfully!',
          );
          // Close modal and call success callback
          if (onCartUpdate) {
            onCartUpdate(
              cartItems.filter(item => item.nop > 0) as
              | InvoiceCartItem[]
              | UnservicedInvoiceCartItem[],
            );
          }
          onClose();
          // Call the success callback to let parent handle navigation
          if (onOrderSuccess) {
            setTimeout(() => {
              onOrderSuccess();
            }, 300);
          }
        } else {
          CommonToastModel(
            'error',
            response.Msg || 'Order confirmation failed',
          );
        }
        setIsConfirming(false);
      } else {
        setIsConfirming(false);
        CommonToastModel('error', response.Msg || 'Invalid user');
      }
      dispatch(hideAlert());
    } catch (error) {
      console.log('Error confirming order:', error);
      setIsConfirming(false);
      dispatch(hideAlert());
    } finally {
      dispatch(hideAlert());
      setIsConfirming(false);
    }
  };

  const handleClose = () => {
    if (onCartUpdate) {
      onCartUpdate(
        cartItems.filter(item => item.nop > 0) as
        | InvoiceCartItem[]
        | UnservicedInvoiceCartItem[],
      );
    }
    onClose();
  };

  const renderCartItem = (item: CartItem, index: number) => (
    <View key={index} style={styles.cartItemContainer}>
      <CustomCards>
        <View style={styles.cartItemContent}>
          <View style={styles.leftSide}>
            <View style={styles.skuHeader}>
              <Text style={styles.skuTitle}>{item.SkuDesc}</Text>
              <View style={styles.skuCodeContainer}>
                <Text style={styles.skuCode}>{item.SkuCode}</Text>
              </View>
            </View>
            <View style={styles.skuDetails}>
              <View style={styles.detailRow}>
                <Ionicons
                  name="pricetag-outline"
                  size={14}
                  color={Colors.primary_shades_bg_3}
                />
                <Text style={styles.priceText}>
                  ₹{formatIndianCurrency(item.SkuDnp)}
                </Text>
              </View>
            </View>
          </View>
          <View style={styles.rightSide}>
            <View style={styles.quantityContainer}>
              <TouchableOpacity
                style={[
                  styles.quantityButton,
                  { borderColor: Colors.RedColor + '90' },
                  item.nop === 0 && styles.quantityButtonDisabled,
                ]}
                onPress={() => removeItem(item)}
                disabled={item.nop === 0}>
                <FontAwesome5
                  name="minus"
                  size={18}
                  color={
                    item.nop === 0 ? Colors.textColor + '40' : Colors.RedColor
                  }
                />
              </TouchableOpacity>
              <TextInput
                style={styles.quantityInput}
                value={item.nop.toString()}
                onChangeText={text => skuChange(item, text)}
                keyboardType="numeric"
                placeholder="0"
                placeholderTextColor={Colors.textColor + '60'}
                textAlignVertical="center"
                multiline={false}
                maxLength={3}
              />
              <TouchableOpacity
                style={[
                  styles.quantityButton,
                  { borderColor: Colors.GreenColor + '90' },
                ]}
                onPress={() => addItem(item)}>
                <FontAwesome5 name="plus" size={18} color={Colors.GreenColor} />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </CustomCards>
    </View>
  );

  return (
    <>
      <CustomFullPageModal
        visible={visible}
        onClose={handleClose}
        title="Cart"
        headerIconFamily="Ionicons"
        headerIconName="cart">
        <View style={styles.modalContainer}>
          <ScrollView
            style={styles.modalContent}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 12 }}>
            {/* Cart Items */}
            {cartItems.map((item, index) => renderCartItem(item, index))}
          </ScrollView>

          {/* Footer with Total and Buttons */}
          <View style={styles.footer}>
            {/* Total Section */}
            <View style={styles.totalSection}>
              <CustomCards>
                <View style={styles.totalContentModern}>
                  <View style={styles.totalLabelRow}>
                    <Ionicons
                      name="wallet-outline"
                      size={22}
                      color={Colors.primary_shades_bg_5}
                      style={{ marginRight: 8 }}
                    />
                    <Text style={styles.totalLabelModern}>
                      Total Ordered Amount
                    </Text>
                  </View>
                  <View style={styles.divider} />
                  <Text style={styles.totalValueModern}>
                    ₹{formatIndianCurrency(totalValue)}
                  </Text>
                  <Text style={styles.subTextModern}>
                    (DNP - Discount + Tax)
                  </Text>
                </View>
              </CustomCards>
            </View>

            {/* Action Buttons */}
            <View style={styles.buttonSection}>
              {orderStatus === 'Unconfirmed' && orderId === '0' ? (
                <View style={styles.fullWidthButtonContainer}>
                  <CustomButton
                    title="Complete Order"
                    onPress={checkOutPopUp}
                    isAPICall={false}
                    disabled={isSubmitting}
                    radius={8}
                    fontSize={16}
                    paddingVertical={10}
                    paddingHorizontal={10}
                    type="Flat"
                    bgColor={Colors.primary_shades_bg_4}
                    useGradient={true}
                    gradientColors={[
                      Colors.primary_shades_bg_2,
                      Colors.primary_shades_bg_5,
                    ]}
                    iconName="send-o"
                    iconFamily="FontAwesome"
                    iconPosition="left"
                  />
                </View>
              ) : orderStatus === 'Unconfirmed' && orderId !== '0' ? (
                <View style={styles.buttonRow}>
                  <View style={styles.buttonHalf}>
                    <CustomButton
                      title="Complete Order"
                      onPress={checkOutPopUp}
                      isAPICall={false}
                      disabled={isSubmitting}
                      radius={8}
                      fontSize={14}
                      paddingVertical={10}
                      paddingHorizontal={10}
                      type="Flat"
                      bgColor={Colors.primary_shades_bg_4}
                      useGradient={true}
                      gradientColors={[
                        Colors.primary_shades_bg_2,
                        Colors.primary_shades_bg_5,
                      ]}
                      iconName="send-o"
                      iconFamily="FontAwesome"
                      iconPosition="left"
                    />
                  </View>
                  <View style={styles.buttonHalf}>
                    <CustomButton
                      title="Confirm"
                      onPress={orderConfirmation}
                      isAPICall={false}
                      disabled={isConfirming}
                      radius={8}
                      fontSize={14}
                      paddingVertical={10}
                      paddingHorizontal={10}
                      type="Flat"
                      bgColor={Colors.GreenColor}
                      useGradient={true}
                      gradientColors={[
                        Colors.GreenColor,
                        Colors.color_dark_green,
                      ]}
                      iconName="check"
                      iconFamily="FontAwesome"
                      iconPosition="left"
                    />
                  </View>
                </View>
              ) : null}
            </View>
          </View>
        </View>
      </CustomFullPageModal>
      <CustomSubmitModal
        visible={isSubmitting}
        onRequestClose={() => setIsSubmitting(false)}
        title="Order"
        subtitle="Please wait while we process your order submission request"
      />
      <CustomSubmitModal
        visible={isConfirming}
        onRequestClose={() => setIsConfirming(false)}
        title="Order Confirmation"
        subtitle="Please wait while we process your order confirmation request"
      />
    </>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
  },
  modalContent: {
    flex: 1,
    padding: 10,
  },
  footer: {
    backgroundColor: Colors.full_white,
    borderTopWidth: 1,
    borderTopColor: Colors.primary_shades_bg_5 + '20',
    paddingHorizontal: 10,
    paddingVertical: 12,
  },
  cartItemContainer: {
    marginBottom: 12,
  },
  cartItemContent: {
    padding: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  leftSide: {
    flex: 1,
    marginRight: 12,
  },
  skuHeader: {
    marginBottom: 6,
  },
  skuTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.primary_shades_bg_5,
    fontFamily: Fonts.PoppinsSemiBold,
    marginBottom: 4,
    lineHeight: 18,
    letterSpacing: 0.2,
  },
  skuCodeContainer: {
    backgroundColor: Colors.primary_shades_bg_5 + '15',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    alignSelf: 'flex-start',
  },
  skuCode: {
    fontSize: 9,
    fontWeight: '600',
    color: Colors.primary_shades_bg_3,
    fontFamily: Fonts.PoppinsMedium,
    lineHeight: 16,
  },
  skuDetails: {
    gap: 4,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  priceText: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.GreenColor,
    fontFamily: Fonts.PoppinsSemiBold,
    lineHeight: 16,
  },
  rightSide: {
    alignItems: 'center',
    position: 'relative',
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: Colors.primary_shades_bg_5 + '50',
    backgroundColor: Colors.primary_tints_bg_10 + '50',
    borderWidth: 1,
    borderRadius: 24,
    paddingVertical: 4,
    paddingHorizontal: 8,
    minWidth: 130,
    justifyContent: 'center',
  },
  quantityButton: {
    width: 30,
    height: 30,
    borderRadius: 18,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.full_white,
    marginHorizontal: 4,
    elevation: 0,
  },
  quantityButtonDisabled: {
    backgroundColor: Colors.textColor + '10',
  },
  quantityInput: {
    width: 40,
    height: 36,
    textAlign: 'center',
    fontSize: 14,
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.textColor,
    backgroundColor: 'transparent',
    borderWidth: 0,
    marginHorizontal: 2,
    padding: 0,
  },
  totalSection: {
    marginBottom: 5,
  },
  buttonSection: {
    marginVertical: 5,
  },
  fullWidthButtonContainer: {
    width: '100%',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
  },
  buttonHalf: {
    flex: 1,
  },
  totalContentModern: {
    alignItems: 'center',
    paddingVertical: 5,
    paddingHorizontal: 10,
  },
  totalLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  totalLabelModern: {
    fontSize: 12,
    fontFamily: Fonts.PoppinsSemiBold,
    color: Colors.primary_shades_bg_5,
    lineHeight: 20,
  },
  divider: {
    width: '80%',
    height: 1.5,
    backgroundColor: Colors.primary_shades_bg_5 + '20',
    marginVertical: 5,
    borderRadius: 1,
  },
  totalValueModern: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.GreenColor,
    fontFamily: Fonts.PoppinsBold,
    marginBottom: 6,
  },
  subTextModern: {
    fontSize: 10,
    color: Colors.textColor,
    fontFamily: Fonts.PoppinsRegular,
    textAlign: 'center',
    marginTop: 2,
  },
});

export default SakshamInvoiceCartModal;
