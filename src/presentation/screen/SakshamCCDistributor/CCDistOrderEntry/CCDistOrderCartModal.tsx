import React, {useState, useEffect} from 'react';
import {View, Text, StyleSheet, ScrollView} from 'react-native';
import {useDispatch} from 'react-redux';
import CustomFullPageModal from '../../../components/CustomFullPageModal';
import CustomCards from '../../../components/CustomCards';
import CustomButton from '../../../components/AllInputs/CustomButtons';
import CustomInputField from '../../../components/AllInputs/CustomInputField';
import CustomDatePicker from '../../../components/AllInputs/CustomDatePicker';
import {Colors, Fonts} from '../../../theme/theme';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {CCDistMappingListItem} from '../../../../domain/entities/SakshamCCDistributor/CCDistMappingListResponse.entities';
import {CCDistProductSkuItem} from '../../../../domain/entities/SakshamCCDistributor/CCDistProductSkuResponse.entities';
import {formatIndianCurrency} from '../../../utils/formatIndianCurrency';
import {CommonToastModel} from '../../../utils/ToastMessageModel';
import moment from 'moment';
import CCDistOrderSkuItem from '../Components/CCDistOrderEntry/CCDistOrderSkuItem';
import {
  hideAlert,
  showAlertWithCallbacks,
} from '../../../store/reducers/alertSlice';
import {AppDispatch} from '../../../store';
import {CCDistOrderEntryRepository} from '../../../../infrastructure/repositories/SakshamCCDistributor/CCDistOrderEntryRepository';
import {OrderInsertUpdateByRetailerUseCase} from '../../../../domain/useCases/SakshamCCDistributor/OrderInsertUpdateByRetailerUseCase';
import {InvoiceInsertUpdateUseCase} from '../../../../domain/useCases/SakshamCCDistributor/InvoiceInsertUpdateUseCase';
import {
  IInvoiceInsertUpdateParams,
  IOrderInsertUpdateByRetailerParams,
} from '../../../../domain/repositories/ICCDistOrderEntryRepository';
import CustomSubmitModal from '../../../components/CustomSubmitModal';
import CustomToastUI from '../../../components/CustomToastUI';
import {COMMON_APP_ROUTE_NAME} from '../../../routes/CommonAppRoutes';

interface CartItem extends CCDistProductSkuItem {
  nop: number;
  totalItemVal: number;
}

interface CCDistOrderCartModalProps {
  visible: boolean;
  onClose: () => void;
  cartArray: CartItem[];
  totalOrderValue: number;
  retailer: CCDistMappingListItem;
  navigation: any;
  onCartUpdate?: (updatedCart: CartItem[]) => void;
  ccUnserviced: boolean;
  oh_id: number;
  onOrderSuccess?: () => void;
}

const CCDistOrderCartModal: React.FC<CCDistOrderCartModalProps> = ({
  visible,
  onClose,
  cartArray,
  totalOrderValue,
  retailer,
  navigation,
  onCartUpdate,
  ccUnserviced,
  oh_id,
  onOrderSuccess,
}) => {
  const dispatch = useDispatch<AppDispatch>();
  const [cartItems, setCartItems] = useState<CartItem[]>(cartArray);
  const [totalValue, setTotalValue] = useState(totalOrderValue);
  const [invNumber, setInvNumber] = useState('');
  const [invDate, setInvDate] = useState(moment().format('YYYY-MM-DD'));
  const [datePickerVisible, setDatePickerVisible] = useState(false);
  const ccDistOrderEntryRepository = new CCDistOrderEntryRepository();
  const orderInsertUpdateByRetailerUseCase =
    new OrderInsertUpdateByRetailerUseCase(ccDistOrderEntryRepository);
  const ccInvoiceInsertUpdateUseCase = new InvoiceInsertUpdateUseCase(
    ccDistOrderEntryRepository,
  );
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setCartItems(cartArray);
    setTotalValue(totalOrderValue);
  }, [cartArray, totalOrderValue]);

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
            },
            onSkip: () => {
              // Do nothing on cancel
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

  const getOrderFlag = () => {
    if (ccUnserviced) {
      return 'N'; // CC unserviced order flag
    } else {
      return 'X'; // Regular order flag
    }
  };

  const checkOutPopUp = async (flag: string) => {
    let orderInfo: any = {};
    let skuDetails: any[] = [];

    if (ccUnserviced) {
      if (!invNumber || invNumber.trim() === '') {
        CommonToastModel('error', 'Please enter Invoice No.');
        return false;
      }
      if (!invDate || invDate.trim() === '') {
        CommonToastModel('error', 'Please select Despatch Date.');
        return false;
      }
      const invDateTemp = moment(invDate).format('DD/MM/YYYY');
      const formattedInvDate =
        invDateTemp.split('/')[2] +
        '-' +
        invDateTemp.split('/')[1] +
        '-' +
        invDateTemp.split('/')[0];
      orderInfo = {
        hdr_id: oh_id || 0,
        sd_id: retailer.sd_id,
        dist_code: retailer.sd_dist_code,
        rtlr_code: retailer.sd_id,
        invoice_id: 0,
        inv_no: invNumber.trim(),
        inv_date: formattedInvDate,
        confirmed_yn: flag,
        invoice_entry_dtl: [],
      };

      // Filter cart items with nop > 0 and prepare SKU details
      cartItems.forEach(order => {
        if (order.nop > 0) {
          skuDetails.push({
            id_sku_code: order.SkuCode,
            id_sku_dnp: order.SkuDnp,
            id_sku_discount_percent: order.SkuDiscountAmt,
            id_sku_gst_rate: order.SkuGstRate,
            od_nop_rtlr: order.nop,
          });
        }
      });
      orderInfo.invoice_entry_dtl = skuDetails;
    } else {
      orderInfo = {
        oh_id: oh_id || 0,
        oh_display_id: '',
        oh_dist_code: retailer.sd_dist_code,
        oh_rtlr_code: retailer.sd_id,
        oh_depot: retailer.sd_depot_code || '',
        sd_id: retailer.sd_id,
        retailer_entry_dtl: [],
      };
      cartItems.forEach(item => {
        if (item.nop > 0) {
          skuDetails.push({
            od_sku_code: item.SkuCode,
            od_sku_dnp: item.SkuDnp,
            od_sku_mrp: item.SkuMrp || 0,
            od_sku_discount_percent: item.SkuDiscountAmt,
            od_sku_gst_rate: item.SkuGstRate,
            od_nop_rtlr: item.nop,
          });
        }
      });
      orderInfo.retailer_entry_dtl = skuDetails;
    }
    // Validate that we have at least one SKU with nop > 0
    if (skuDetails.length === 0) {
      CommonToastModel(
        'error',
        'Please add at least one item to the cart before proceeding.',
      );
      return false;
    }
    dispatch(
      showAlertWithCallbacks({
        isVisible: true,
        headerText: 'ORDER ENTRY',
        subHeaderText: `Are you sure to submit this order?\n\nTotal Amount: ₹${formatIndianCurrency(
          totalValue,
        )}\nItems: ${skuDetails.length}`,
        confirmActionButtonText: 'Yes, proceed!',
        skipButtonText: 'Cancel',
        allowSkip: true,
        iconName: 'question',
        onConfirm: async () => {
          try {
            if (ccUnserviced) {
              await CCInvoiceInsertUpdate(orderInfo);
            } else {
              await OrderInsertUpdateByRetailer(orderInfo);
            }
          } catch (error) {
            console.error('Order submission error:', error);
            CommonToastModel('error', 'Something went wrong');
          }
        },
        onSkip: () => {
          // Do nothing on cancel
        },
      }) as any,
    );
  };

  const CCInvoiceInsertUpdate = async (jsonData: any) => {
    try {
      setIsSubmitting(true);
      const params: IInvoiceInsertUpdateParams = {
        jsonstr: JSON.stringify(jsonData),
      };
      const response = await ccInvoiceInsertUpdateUseCase.execute(params);
      if (response.ValidUserYN === 'Y') {
        if (response.NoOfRecord > 0) {
          CommonToastModel(
            'success',
            response.Msg || 'Order submitted successfully',
            5000,
          );
          // Close modal and call success callback
          if (onCartUpdate) {
            onCartUpdate(cartItems.filter(item => item.nop > 0));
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
            response.Msg || 'Order submission failed',
            5000,
          );
        }
      } else {
        CommonToastModel('error', 'Invalid User', 5000);
      }
      setIsSubmitting(false);
      dispatch(hideAlert());
    } catch (error) {
      console.error('CCInvoiceInsertUpdate error:', error);
      setIsSubmitting(false);
      dispatch(hideAlert());
    } finally {
      setIsSubmitting(false);
      dispatch(hideAlert());
    }
  };

  const OrderInsertUpdateByRetailer = async (jsonData: any) => {
    try {
      setIsSubmitting(true);
      const params: IOrderInsertUpdateByRetailerParams = {
        jsonstr: JSON.stringify(jsonData),
      };
      const response = await orderInsertUpdateByRetailerUseCase.execute(params);
      if (response.ValidUserYN === 'Y') {
        if (response.NoOfRecord > 0) {
          CommonToastModel(
            'success',
            response.Msg || 'Order submitted successfully',
            3000,
          );
          // Close modal and call success callback
          if (onCartUpdate) {
            onCartUpdate(cartItems.filter(item => item.nop > 0));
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
            response.Msg || 'Order submission failed',
            5000,
          );
        }
      } else {
        CommonToastModel('error', 'Invalid User', 5000);
      }
      dispatch(hideAlert());
      setIsSubmitting(false);
    } catch (error) {
      console.error('OrderInsertUpdateByRetailer error:', error);
      setIsSubmitting(false);
      dispatch(hideAlert());
    } finally {
      setIsSubmitting(false);
      dispatch(hideAlert());
    }
  };

  const handleClose = () => {
    if (onCartUpdate) {
      onCartUpdate(cartItems.filter(item => item.nop > 0));
    }
    onClose();
  };

  const renderCartItem = (item: CartItem, index: number) => (
    <CCDistOrderSkuItem
      key={index}
      item={item}
      index={index}
      onAddItem={addItem}
      onRemoveItem={removeItem}
      onSkuChange={skuChange}
    />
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
          {/* Scrollable Content */}
          <ScrollView
            style={styles.scrollableContent}
            showsVerticalScrollIndicator={false}>
            {/* Invoice Details Section */}
            {ccUnserviced && (
              <View style={styles.invoiceSection}>
                <CustomCards>
                  <View style={styles.invoiceContent}>
                    <CustomInputField
                      label="Invoice No"
                      requiredStar={true}
                      value={invNumber}
                      onChangeText={setInvNumber}
                      isFloatingLabel={false}
                      placeholder="Enter Invoice No"
                    />
                    <CustomDatePicker
                      label="Despatch Date"
                      required={true}
                      selectedDate={invDate}
                      onSelectDate={setInvDate}
                      isVisible={datePickerVisible}
                      setIsVisible={setDatePickerVisible}
                      showLabel={true}
                      maxDate={moment().format('DD-MM-YYYY')}
                    />
                  </View>
                </CustomCards>
              </View>
            )}
            {/* Cart Items */}
            {cartItems.map((item, index) => renderCartItem(item, index))}
          </ScrollView>

          {/* Fixed Footer */}
          <View style={styles.fixedFooter}>
            {/* Total Section */}
            <View style={styles.totalSection}>
              <CustomCards>
                <View style={styles.totalContentModern}>
                  <View style={styles.totalLabelRow}>
                    <Ionicons
                      name="wallet-outline"
                      size={22}
                      color={Colors.primary_shades_bg_5}
                      style={{marginRight: 8}}
                    />
                    <Text style={styles.totalLabelModern}>
                      Total Order Amount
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
              <CustomButton
                title="Complete Order"
                onPress={() => checkOutPopUp(getOrderFlag())}
                isAPICall={false}
                disabled={false}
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
          </View>
        </View>
        <CustomToastUI />
      </CustomFullPageModal>
      <CustomSubmitModal
        visible={isSubmitting}
        onRequestClose={() => setIsSubmitting(false)}
        title="Order Submission"
        subtitle="Please wait while we process your order submission request"
      />
    </>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
  },
  scrollableContent: {
    flex: 1,
    padding: 10,
    paddingBottom: 200, // Add bottom padding to prevent footer overlap
  },
  fixedFooter: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Colors.full_white,
    padding: 8,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: -2},
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 5,
  },
  invoiceSection: {
    marginBottom: 10,
  },
  invoiceContent: {
    padding: 10,
  },
  totalSection: {
    marginTop: 5,
    marginBottom: 10,
  },
  totalContentModern: {
    alignItems: 'center',
    paddingVertical: 5,
    paddingHorizontal: 5,
  },
  totalLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  totalLabelModern: {
    fontSize: 12,
    fontFamily: Fonts.PoppinsSemiBold,
    color: Colors.primary_shades_bg_5,
    lineHeight: 24,
  },
  divider: {
    width: '80%',
    height: 1.5,
    backgroundColor: Colors.primary_shades_bg_5 + '20',
    marginVertical: 6,
    borderRadius: 1,
  },
  totalValueModern: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.GreenColor,
    fontFamily: Fonts.PoppinsBold,
    marginBottom: 3,
  },
  subTextModern: {
    fontSize: 10,
    color: Colors.textColor,
    fontFamily: Fonts.PoppinsRegular,
    textAlign: 'center',
    marginTop: 1,
  },
  buttonSection: {
    marginBottom: 5,
  },
});

export default CCDistOrderCartModal;
