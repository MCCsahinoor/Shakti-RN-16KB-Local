import React, {useCallback, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import {useFocusEffect} from '@react-navigation/native';
import CustomCards from '../../../components/CustomCards';
import CustomButton from '../../../components/AllInputs/CustomButtons';
import CustomInputField from '../../../components/AllInputs/CustomInputField';
import CustomDatePicker from '../../../components/AllInputs/CustomDatePicker';
import {Colors, Fonts} from '../../../theme/theme';
import {formatIndianCurrency} from '../../../utils/formatIndianCurrency';
import {CommonToastModel} from '../../../utils/ToastMessageModel';
import moment from 'moment';

import {IOrderEntryGetDetailParams} from '../../../../domain/repositories/ICCDistOrderEntryRepository';
import {OrderEntryGetDetailUseCase} from '../../../../domain/useCases/SakshamCCDistributor/OrderEntryGetDetailUseCase';
import {CCDistOrderEntryRepository} from '../../../../infrastructure/repositories/SakshamCCDistributor/CCDistOrderEntryRepository';
import {ICCDistOrderEntryDetailItem} from '../../../../domain/entities/SakshamCCDistributor/CCDistOrderEntryDetailItem.entities';
import {CCDistOrderEntryDetailHeader} from '../../../../domain/entities/SakshamCCDistributor/CCDistOrderEntryDetailHeader.entities';
import {OrderApprovalUpdateUseCase} from '../../../../domain/useCases/SakshamCCDistributor/OrderApprovalUpdateUseCase';
import {CCDistOrderApprovalRepository} from '../../../../infrastructure/repositories/SakshamCCDistributor/CCDistOrderApprovalRepository';
import {AuthRepository} from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import {GetUserDetailsUseCase} from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import CustomInnerPageHeader from '../../../components/Header/CustomInnerPageHeader';
import {useDispatch} from 'react-redux';
import {
  showAlertWithCallbacks,
  hideAlert,
} from '../../../store/reducers/alertSlice';
import {AppDispatch} from '../../../store';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import CustomSubmitModal from '../../../components/CustomSubmitModal';
import OrderItemCard from '../Components/CCDistOrderApproval/OrderItemCard';
import CCDistOrderApprovalFooter from '../Components/CCDistOrderApproval/CCDistOrderApprovalFooter';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import DealerInfoCard from '../Components/CCDistOrderApproval/DealerInfoCard';

const actual_total = (
  sku_dnp: number,
  sku_nop: number,
  sku_discount_percent: number,
  sku_gst_rate: number,
): number => {
  return (
    Number(sku_nop) *
    (Number(sku_dnp) -
      Number(sku_discount_percent) +
      (Number(sku_dnp) - Number(sku_discount_percent)) *
        (Number(sku_gst_rate) / 100))
  );
};

interface CCDistOrderApproveRejectProps {
  navigation: any;
  route: {params: {oh_id: number; isOrderHistory: boolean}};
}

type OrderItem = ICCDistOrderEntryDetailItem & {
  removeItem?: boolean;
  totalItemVal?: string;
};

const CCDistOrderApproveReject = ({
  navigation,
  route,
}: CCDistOrderApproveRejectProps) => {
  const {oh_id, isOrderHistory} = route.params || {};
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [orderHeader, setOrderHeader] =
    useState<CCDistOrderEntryDetailHeader | null>(null);
  const [orderCartList, setOrderCartList] = useState<OrderItem[]>([]);
  const [totalOrderValue, setTotalOrderValue] = useState<number>(0);
  const [invNumber, setInvNumber] = useState<string>('');
  const [invDate, setInvDate] = useState<string>(moment().format('YYYY-MM-DD'));
  const [datePickerVisible, setDatePickerVisible] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const ccdistOrderEntryRepository = new CCDistOrderEntryRepository();
  const orderEntryGetDetailUseCase = new OrderEntryGetDetailUseCase(
    ccdistOrderEntryRepository,
  );
  const orderApprovalRepository = new CCDistOrderApprovalRepository();
  const orderApprovalUpdateUseCase = new OrderApprovalUpdateUseCase(
    orderApprovalRepository,
  );
  const dispatch = useDispatch<AppDispatch>();

  useFocusEffect(
    useCallback(() => {
      fetchOrderDetail();
    }, []),
  );

  const fetchOrderDetail = async () => {
    try {
      setIsLoading(true);
      const params: IOrderEntryGetDetailParams = {oh_id: oh_id.toString()};
      const response = await orderEntryGetDetailUseCase.execute(params);
      if (response.Header) setOrderHeader(response.Header);
      if (response.Details.length > 0) {
        // Add removeItem and totalItemVal for each item
        const details: OrderItem[] = response.Details.map(
          (item: ICCDistOrderEntryDetailItem) => ({
            ...item,
            removeItem: false,
            totalItemVal: (
              Number(item.od_sku_dnp) * Number(item.od_nop_dist)
            ).toFixed(2),
          }),
        );
        setOrderCartList(details);
        recalculateTotal(details);
      }
    } catch (error) {
      CommonToastModel('error', 'Failed to fetch order details');
    } finally {
      setIsLoading(false);
    }
  };

  const recalculateTotal = (cart: OrderItem[]) => {
    let total = 0;
    cart.forEach((item: OrderItem) => {
      total += actual_total(
        item.od_sku_dnp,
        item.od_nop_dist,
        item.od_sku_discount_percent,
        item.od_sku_gst_rate,
      );
    });
    setTotalOrderValue(Number(total));
  };

  const handleSkuChange = (item: OrderItem, newNop: string) => {
    let nopValue = Number(newNop) || 0;
    if (nopValue === 0) item.od_nop_dist = 0;
    else if (nopValue % item.order_nop_step !== 0) {
      item.od_nop_dist = item.order_nop_step;
      dispatch(
        showAlertWithCallbacks({
          isVisible: true,
          headerText: `${item.sku_desc} (${item.od_sku_code})`,
          subHeaderText: `Please enter multiply of- ${item.order_nop_step}`,
          confirmActionButtonText: 'OK',
          skipButtonText: 'Cancel',
          allowSkip: true,
          iconName: 'alert',
          onConfirm: () => {
            dispatch(hideAlert());
            item.od_nop_dist = item.order_nop_step;
            item.totalItemVal = (
              Number(item.od_sku_dnp) * Number(item.od_nop_dist)
            ).toFixed(2);
            const updatedCart = [...orderCartList];
            recalculateTotal(updatedCart);
            setOrderCartList(updatedCart);
          },
          onSkip: () => {
            dispatch(hideAlert());
          },
        }) as any,
      );
    } else {
      item.od_nop_dist = nopValue;
    }
    item.totalItemVal = (
      Number(item.od_sku_dnp) * Number(item.od_nop_dist)
    ).toFixed(2);
    const updatedCart = [...orderCartList];
    recalculateTotal(updatedCart);
    setOrderCartList(updatedCart);
  };

  const addItem = (item: OrderItem) => {
    item.od_nop_dist = Number(item.od_nop_dist) + Number(item.order_nop_step);
    item.totalItemVal = (
      Number(item.od_sku_dnp) * Number(item.od_nop_dist)
    ).toFixed(2);
    const updatedCart = [...orderCartList];
    recalculateTotal(updatedCart);
    setOrderCartList(updatedCart);
  };

  const removeItem = (item: OrderItem) => {
    if (item.od_nop_dist > 0) {
      item.od_nop_dist = Number(item.od_nop_dist) - Number(item.order_nop_step);
    }
    item.totalItemVal = (
      Number(item.od_sku_dnp) * Number(item.od_nop_dist)
    ).toFixed(2);
    const updatedCart = [...orderCartList];
    recalculateTotal(updatedCart);
    setOrderCartList(updatedCart);
  };

  const handleOrderApprovalUpdate = async (Info: any) => {
    try {
      setIsSubmitting(true);
      const res = await orderApprovalUpdateUseCase.execute({
        jsonstr: JSON.stringify(Info),
      });
      if (res?.ValidUserYN === 'Y') {
        if (res?.NoOfRecord > 0) {
          CommonToastModel('success', res?.Msg || 'Order updated successfully');
          navigation.goBack();
        } else {
          CommonToastModel('error', res?.Msg || 'Order not updated');
        }
      } else {
        CommonToastModel('error', res?.Msg || 'Invalid User');
      }
      dispatch(hideAlert());
      setIsSubmitting(false);
    } catch (error) {
      dispatch(hideAlert());
      setIsSubmitting(false);
      console.log('error', error);
    } finally {
      setIsSubmitting(false);
      dispatch(hideAlert());
    }
  };

  const orderConfirmation = async (flag: string) => {
    if (flag === 'A') {
      if (!invNumber) {
        CommonToastModel('error', 'Please enter Invoice No.', 3000);
        return;
      }
      if (!invDate) {
        CommonToastModel('error', 'Please select Despatch Date.', 3000);
        return;
      }
    }
    const userDetails = getUserDetailsUseCase.execute();
    const userId = userDetails?.userId || '';

    const Info = {
      oh_id,
      oh_status: flag === 'A' ? 'Dist_Approved' : 'Dist_Rejected',
      oh_pmt_mode: '',
      inv_no: invNumber,
      inv_date: moment(invDate).format('YYYY-MM-DD'),
      oh_dist_update_by: userId,
      dist_approval_dtls: orderCartList.map((item: OrderItem) => ({
        od_sku_code: item.od_sku_code,
        od_sku_dnp: item.od_sku_dnp,
        od_sku_mrp: item.od_sku_mrp,
        od_sku_discount_percent: item.od_sku_discount_percent,
        od_sku_gst_rate: item.od_sku_gst_rate,
        od_nop_rtlr: item.od_nop_rtlr,
        od_nop_dist: flag === 'R' ? 0 : item.removeItem ? 0 : item.od_nop_dist,
      })),
    };
    console.log('Info', Info);
    dispatch(
      showAlertWithCallbacks({
        isVisible: true,
        headerText: flag === 'A' ? 'ORDER APPROVE' : 'ORDER REJECT',
        subHeaderText: 'Are you sure to submit?',
        confirmActionButtonText: 'Confirm',
        skipButtonText: 'Cancel',
        allowSkip: true,
        iconName: 'alert',
        onConfirm: async () => {
          await handleOrderApprovalUpdate(Info);
        },
        onSkip: () => {
          dispatch(hideAlert());
        },
      }) as any,
    );
  };

  return (
    <>
      <CustomInnerPageHeader
        navigation={navigation}
        headerTitle={isOrderHistory ? 'Order History' : 'Order Details'}
        borderRadius={16}
      />
      <View style={{flex: 1}}>
        {isLoading ? (
          <View style={{padding: 10}}>
            <CustomShimmerEffect
              borderRadius={5}
              height={100}
              width="100%"
              count={6}
            />
          </View>
        ) : (
          <>
            <View
              style={{
                padding: 5,
                backgroundColor: Colors.pageBackground,
                zIndex: 2,
                gap: 10,
                borderBottomWidth: 1.5,
                borderBottomColor: Colors.primary_shades_bg_5 + '50',
              }}>
              {/* Dealer Info */}
              {orderHeader && (
                <DealerInfoCard
                  dealerName={orderHeader.SdName || ''}
                  orderId={orderHeader.OhDisplayId || ''}
                />
              )}
              {/* Invoice Section */}
              {!isOrderHistory && (
                <CustomCards>
                  <View style={{padding: 10}}>
                    <CustomInputField
                      label="Invoice No"
                      requiredStar={true}
                      value={invNumber}
                      onChangeText={(val: string) => setInvNumber(val)}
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
              )}
            </View>
            <ScrollView
              style={{flex: 1, padding: 10, marginTop: 0}}
              contentContainerStyle={{paddingBottom: 100}}>
              {/* Order Items */}
              {orderCartList.map((item, idx) => (
                <OrderItemCard
                  key={item.od_sku_code + idx}
                  item={item}
                  onQuantityChange={handleSkuChange}
                  onAddItem={addItem}
                  onRemoveItem={removeItem}
                />
              ))}
            </ScrollView>
            <CCDistOrderApprovalFooter
              totalOrderValue={totalOrderValue}
              isOrderHistory={isOrderHistory}
              orderStatus={orderHeader?.OhStatus || ''}
              isSubmitting={isSubmitting}
              onReject={() => orderConfirmation('R')}
              onApprove={() => orderConfirmation('A')}
            />
          </>
        )}
      </View>

      <CustomSubmitModal
        visible={isSubmitting}
        onRequestClose={() => setIsSubmitting(false)}
        title="Order Approval/Rejection"
        subtitle="Please wait while we process your order approval/rejection request"
      />
    </>
  );
};

const styles = StyleSheet.create({});

export default CCDistOrderApproveReject;
