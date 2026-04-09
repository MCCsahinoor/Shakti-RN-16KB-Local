import React, {useState} from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import {Colors, Fonts} from '../../../theme/theme';
import {
  InvoiceUnservicedOrderItem,
  IInvoiceUnservicedOrderItem,
} from '../../../../domain/entities/SakshamCCDistributor/InvoiceUnservicedOrdersResponse.entities';
import {InvoiceUnservicedRetailerItem} from '../../../../domain/entities/SakshamCCDistributor/InvoiceUnservicedRetailerListResponse.entities';
import {SakshamUnservicedOrderRepository} from '../../../../infrastructure/repositories/SakshamCCDistributor/SakshamUnservicedOrderRepository';
import {SakshamInvoiceInsertUpdateUseCase} from '../../../../domain/useCases/SakshamCCDistributor/SakshamInvoiceInsertUpdateUseCase';
import {InvoiceUpdateNoServiceUseCase} from '../../../../domain/useCases/SakshamCCDistributor/InvoiceUpdateNoServiceUseCase';
import DealerInfoGradientCard from '../Components/SakshamUnservicedOrder/DealerInfoGradientCard';
import CustomInnerPageHeader from '../../../components/Header/CustomInnerPageHeader';
import UnservicedOrderItem from '../Components/SakshamUnservicedOrder/UnservicedOrderItem';
import OrderInfoCard from '../Components/SakshamUnservicedOrder/OrderInfoCard';
import CustomFlatList from '../../../components/CustomFlatList';
import {useSearchAndLoadMore} from '../../../hooks/useSearchAndLoadMore';
import {useDispatch} from 'react-redux';
import {AppDispatch} from '../../../store';
import {
  showAlertWithCallbacks,
  hideAlert,
} from '../../../store/reducers/alertSlice';
import {CommonToastModel} from '../../../utils/ToastMessageModel';
import {GetUserDetailsUseCase} from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import {AuthRepository} from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import CustomSubmitModal from '../../../components/CustomSubmitModal';

const SakshamUnservicedOrderDetails = ({navigation, route}: any) => {
  const dispatch = useDispatch<AppDispatch>();
  const {
    orderItem,
    rtlrInfo,
  }: {
    orderItem: InvoiceUnservicedOrderItem[];
    rtlrInfo: InvoiceUnservicedRetailerItem;
  } = route.params || {};

  // State
  const [ordersList, setOrdersList] = useState(orderItem || []);
  const [totalOrderValue, setTotalOrderValue] = useState(0);
  const [isCancelling, setIsCancelling] = useState(false);
  const [isCreating, setIsCreating] = useState(false);

  // Repositories and use cases
  const sakshamUnservicedOrderRepository =
    new SakshamUnservicedOrderRepository();
  const sakshamInvoiceInsertUpdateUseCase =
    new SakshamInvoiceInsertUpdateUseCase(sakshamUnservicedOrderRepository);
  const sakshamInvoiceUpdateNoServiceUseCase =
    new InvoiceUpdateNoServiceUseCase(sakshamUnservicedOrderRepository);
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);

  const {loadMoreData, hasMore, loadMore} = useSearchAndLoadMore(
    ordersList,
    [],
    {onlyLoadMore: true, itemsPerPage: 10},
  );

  // Calculation function
  const actual_total = (
    sku_dnp: any,
    sku_nop: any,
    sku_discount_percent: any,
    sku_gst_rate: any,
  ) => {
    return (
      Number(sku_nop) *
      (Number(sku_dnp) -
        Number(sku_discount_percent) +
        (Number(sku_dnp) - Number(sku_discount_percent)) *
          (Number(sku_gst_rate) / 100))
    );
  };

  // Recalculate total order value
  const recalcTotal = (list: InvoiceUnservicedOrderItem[]) => {
    let total_val = 0;
    list.forEach(skudata => {
      total_val += actual_total(
        skudata.SkuDnp,
        skudata.SkuNop,
        skudata.SkuDiscPercentage,
        skudata.SkuGstRate,
      );
    });
    setTotalOrderValue(Number(total_val));
  };

  // Handlers
  const skuChange = (item: InvoiceUnservicedOrderItem, value: string) => {
    let nop = Number(value);
    let updatedList = ordersList.map(skudata => {
      if (skudata.SkuCode === item.SkuCode) {
        // Validation
        if (nop > 0 && nop % Number(item.OrderNopStep) !== 0) {
          dispatch(
            showAlertWithCallbacks({
              isVisible: true,
              headerText: item.SkuDesc,
              subHeaderText: `Please enter multiple of- ${item.OrderNopStep}`,
              confirmActionButtonText: 'OK',
              skipButtonText: '',
              allowSkip: false,
              iconName: 'alert',
              onConfirm: () => {
                dispatch(hideAlert());
              },
            }) as any,
          );
          nop = Number(item.OrderNopStep);
        }
        const updatedObj: IInvoiceUnservicedOrderItem = {
          oh_id: skudata.OhId,
          oh_display_id: skudata.OhDisplayId,
          oh_confirmed_on: skudata.OhConfirmedOn,
          sku_desc: skudata.SkuDesc,
          sku_code: skudata.SkuCode,
          sku_nop: nop,
          sku_dnp: skudata.SkuDnp,
          sku_disc_percentage: skudata.SkuDiscPercentage,
          order_nop_step: skudata.OrderNopStep,
          sku_gst_rate: skudata.SkuGstRate,
          listOrderEntryInvoiceGetUnServiceListModel:
            skudata.ListOrderEntryInvoiceGetUnServiceListModel,
        };
        return new InvoiceUnservicedOrderItem(updatedObj);
      }
      return skudata;
    });
    setOrdersList(updatedList);
    recalcTotal(updatedList);
  };

  const addItem = (item: InvoiceUnservicedOrderItem) => {
    let updatedList = ordersList.map(skudata => {
      if (skudata.SkuCode === item.SkuCode) {
        const newNop = Number(skudata.SkuNop) + Number(skudata.OrderNopStep);
        const updatedObj: IInvoiceUnservicedOrderItem = {
          oh_id: skudata.OhId,
          oh_display_id: skudata.OhDisplayId,
          oh_confirmed_on: skudata.OhConfirmedOn,
          sku_desc: skudata.SkuDesc,
          sku_code: skudata.SkuCode,
          sku_nop: newNop,
          sku_dnp: skudata.SkuDnp,
          sku_disc_percentage: skudata.SkuDiscPercentage,
          order_nop_step: skudata.OrderNopStep,
          sku_gst_rate: skudata.SkuGstRate,
          listOrderEntryInvoiceGetUnServiceListModel:
            skudata.ListOrderEntryInvoiceGetUnServiceListModel,
        };
        return new InvoiceUnservicedOrderItem(updatedObj);
      }
      return skudata;
    });
    setOrdersList(updatedList);
    recalcTotal(updatedList);
  };

  const removeItem = (item: InvoiceUnservicedOrderItem) => {
    let updatedList = ordersList.map(skudata => {
      if (skudata.SkuCode === item.SkuCode) {
        const newNop = Math.max(
          0,
          Number(skudata.SkuNop) - Number(skudata.OrderNopStep),
        );
        const updatedObj: IInvoiceUnservicedOrderItem = {
          oh_id: skudata.OhId,
          oh_display_id: skudata.OhDisplayId,
          oh_confirmed_on: skudata.OhConfirmedOn,
          sku_desc: skudata.SkuDesc,
          sku_code: skudata.SkuCode,
          sku_nop: newNop,
          sku_dnp: skudata.SkuDnp,
          sku_disc_percentage: skudata.SkuDiscPercentage,
          order_nop_step: skudata.OrderNopStep,
          sku_gst_rate: skudata.SkuGstRate,
          listOrderEntryInvoiceGetUnServiceListModel:
            skudata.ListOrderEntryInvoiceGetUnServiceListModel,
        };
        return new InvoiceUnservicedOrderItem(updatedObj);
      }
      return skudata;
    });
    setOrdersList(updatedList);
    recalcTotal(updatedList);
  };

  // Cancel order
  const cancelOrderPrompt = () => {
    dispatch(
      showAlertWithCallbacks({
        isVisible: true,
        headerText: 'CANCEL ORDER',
        subHeaderText: 'Are you sure to cancel this order?',
        confirmActionButtonText: 'Yes, proceed!',
        skipButtonText: 'No',
        allowSkip: true,
        iconName: 'alert',
        onConfirm: () => {
          InvoiceUpdateNoService();
        },
        onSkip: () => {
          dispatch(hideAlert());
        },
      }) as any,
    );
  };

  const InvoiceUpdateNoService = async () => {
    setIsCancelling(true);
    try {
      const res = await sakshamInvoiceUpdateNoServiceUseCase.execute({
        order_hdr_id: ordersList[0]?.OhId,
      });
      if (res.ValidUserYN === 'Y') {
        if (res.NoOfRecord > 0) {
          CommonToastModel(
            'success',
            res.Msg || 'Order cancelled successfully',
          );
          navigation.goBack();
        } else {
          CommonToastModel('error', res.Msg || 'Failed to cancel order');
        }
      } else {
        CommonToastModel('error', res.Msg || 'Invalid user');
      }
      dispatch(hideAlert());
      setIsCancelling(false);
    } catch (err: any) {
      console.log(err);
      dispatch(hideAlert());
      setIsCancelling(false);
    } finally {
      dispatch(hideAlert());
      setIsCancelling(false);
    }
  };

  // Invoice insert/update
  const InvoiceInsertUpdate = async () => {
    setIsCreating(true);
    try {
      const userDetails = await getUserDetailsUseCase.execute();
      const info: any = {
        hdr_id: ordersList[0]?.OhId,
        dist_code: userDetails?.userId,
        rtlr_code: rtlrInfo?.DlrDealerCode,
        invoice_id: 0,
        confirmed_yn: 'N',
        invoice_entry_dtl: ordersList
          .filter(order => order.SkuNop > 0)
          .map(order => ({
            id_sku_code: order.SkuCode,
            id_sku_dnp: order.SkuDnp,
            id_sku_discount_percent: order.SkuDiscPercentage,
            id_sku_gst_rate: order.SkuGstRate,
            od_nop_rtlr: order.SkuNop,
          })),
      };
      const params = {
        jsonstr: JSON.stringify(info),
      };
      const res = await sakshamInvoiceInsertUpdateUseCase.execute(params);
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
      dispatch(hideAlert());
      setIsCreating(false);
    } catch (err: any) {
      console.log(err);
      dispatch(hideAlert());
      setIsCreating(false);
    } finally {
      dispatch(hideAlert());
      setIsCreating(false);
    }
  };

  // Checkout popup
  const checkOutPopUp = () => {
    dispatch(
      showAlertWithCallbacks({
        isVisible: true,
        headerText: 'CREATE INVOICE',
        subHeaderText: 'Are you sure to submit this order?',
        confirmActionButtonText: 'Yes, proceed!',
        skipButtonText: 'No',
        allowSkip: true,
        iconName: 'alert',
        onConfirm: () => {
          InvoiceInsertUpdate();
        },
        onSkip: () => {
          dispatch(hideAlert());
        },
      }) as any,
    );
  };

  return (
    <View style={styles.container}>
      <CustomInnerPageHeader
        navigation={navigation}
        headerTitle={'Unserviced Order Details'}
        borderRadius={10}
      />
      <DealerInfoGradientCard dealerName={rtlrInfo?.DlrDealerName} />
      {ordersList.length > 0 && (
        <OrderInfoCard
          orderId={ordersList[0]?.OhDisplayId}
          orderDate={ordersList[0]?.OhConfirmedOn}
        />
      )}
      <CustomFlatList
        data={loadMoreData}
        keyExtractor={(item, index) => item.SkuCode + index}
        renderItem={({item}) => (
          <UnservicedOrderItem
            item={item}
            addItem={addItem}
            removeItem={removeItem}
            skuChange={skuChange}
          />
        )}
        contentContainerStyle={{paddingBottom: 120, paddingHorizontal: 10}}
        hasMore={hasMore}
        onEndReached={loadMore}
      />
      <View style={styles.footer}>
        <TouchableOpacity style={styles.cancelBtn} onPress={cancelOrderPrompt}>
          <Text style={styles.footerBtnText}>Cancel Order</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.createBtn} onPress={checkOutPopUp}>
          <Text style={styles.footerBtnText}>Create Retailer's Invoice</Text>
          <Text style={styles.footerBtnSubText}>From Own Godown</Text>
        </TouchableOpacity>
      </View>
      <CustomSubmitModal
        visible={isCancelling || isCreating}
        onRequestClose={() => {
          setIsCancelling(false);
          setIsCreating(false);
        }}
        title={isCancelling ? 'Cancelling Order' : 'Creating Invoice'}
        subtitle={
          isCancelling
            ? 'Please wait while we process your order cancellation request'
            : 'Please wait while we process your invoice creation request'
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1},
  footer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    height: 50,
  },
  cancelBtn: {
    flex: 1,
    backgroundColor: Colors.color_dark_red,
    alignItems: 'center',
    justifyContent: 'center',
    borderTopLeftRadius: 20,
  },
  createBtn: {
    flex: 1,
    backgroundColor: Colors.GreenColor,
    alignItems: 'center',
    justifyContent: 'center',
    borderTopRightRadius: 20,
  },
  footerBtnText: {color: Colors.full_white, fontSize: 12, fontWeight: 'bold'},
  footerBtnSubText: {color: Colors.full_white, fontSize: 10},
});

export default SakshamUnservicedOrderDetails;
