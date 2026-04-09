import React, { useCallback, useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import CustomInnerPageHeader from '../../../components/Header/CustomInnerPageHeader';
import CustomDropdown from '../../../components/AllInputs/CustomDropdown';
import CustomCards from '../../../components/CustomCards';
import { DistPendingRtlrDetails } from '../../../../domain/entities/SakshamCCDistributor/DistPendingRtlrResponse.entities';
import { PaymentTypeDetails } from '../../../../domain/entities/SakshamCCDistributor/PaymentTypeDetails.entities';
import { SakshamOrderApprovalRepository } from '../../../../infrastructure/repositories/SakshamCCDistributor/SakshamOrderApprovalRepository';
import { useFocusEffect } from '@react-navigation/native';
import { DistApprovalVr1UseCase } from '../../../../domain/useCases/SakshamCCDistributor/DistApprovalVr1UseCase';
import { ValidateAndInsertOrderUseCase } from '../../../../domain/useCases/SakshamCCDistributor/ValidateAndInsertOrderUseCase';
import { GetBilltoUseCase } from '../../../../domain/useCases/SakshamCCDistributor/GetBilltoUseCase';
import { GetTPUseCase } from '../../../../domain/useCases/SakshamCCDistributor/GetTPUseCase';
import { GetLovOrderTypeUseCase } from '../../../../domain/useCases/SakshamCCDistributor/GetLovOrderTypeUseCase';
import { GetLovPaymentMethodUseCase } from '../../../../domain/useCases/SakshamCCDistributor/GetLovPaymentMethodUseCase';
import { GetSubDUseCase } from '../../../../domain/useCases/SakshamCCDistributor/GetSubDUseCase';
import { GetChqUseCase } from '../../../../domain/useCases/SakshamCCDistributor/GetChqUseCase';
import {
  IGetBilltoParams,
  IGetChqParams,
  IGetLovPaymentMethodParams,
  IGetSubDParams,
  IGetTPParams,
  IValidateAndInsertOrderParams,
} from '../../../../domain/repositories/ISakshamOrderApprovalRepository';
import { GetUserDetailsUseCase } from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import { AuthRepository } from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import Icon from 'react-native-vector-icons/Ionicons';
import { BilltoListItem } from '../../../../domain/entities/SakshamCCDistributor/GetBilltoResponse.entities';
import { LovOrderTypeItem } from '../../../../domain/entities/SakshamCCDistributor/LovOrderTypeResponse.entities';
import { CommonToastModel } from '../../../utils/ToastMessageModel';
import { LovPaymentMethodItem } from '../../../../domain/entities/SakshamCCDistributor/LovPaymentMethodResponse.entities';
import { ChqListItem } from '../../../../domain/entities/SakshamCCDistributor/GetChqResponse.entities';
import OrderApprovalSkuCard from '../Components/SakshamOrderApproval/OrderApprovalSkuCard';
import SakshamOrderApprovalFooter from '../Components/SakshamOrderApproval/SakshamOrderApprovalFooter';
import { DistPendingRtlrOrderDetails } from '../../../../domain/entities/SakshamCCDistributor/DistPendingRtlrOrderDetails.entities';
import { SakshamCreateInvoiceRepository } from '../../../../infrastructure/repositories/SakshamCCDistributor/SakshamCreateInvoiceRepository';
import { GetInvoiceDetailsUseCase } from '../../../../domain/useCases/SakshamCCDistributor/GetInvoiceDetailsUseCase';
import { IGetInvoiceDetailsParams } from '../../../../domain/repositories/ISakshamCreateInvoiceRepository';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import SkuItemShimmer from '../Components/SakshamCreateInvoice/SkuItemShimmer';
import { TPListItem } from '../../../../domain/entities/SakshamCCDistributor/GetTPResponse.entities';
import { SubDListItem } from '../../../../domain/entities/SakshamCCDistributor/GetSubDResponse.entities';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '../../../store';
import {
  showAlertWithCallbacks,
  hideAlert,
} from '../../../store/reducers/alertSlice';
import CustomSubmitModal from '../../../components/CustomSubmitModal';
import { OrderDetails } from '../../../../domain/entities/SakshamCCDistributor/OrderDetails.entities';

type ExtendedOrderDetails = OrderDetails & {
  totalItemVal?: string;
  removeItem?: boolean;
};

const SakshamOrderApproveReject = ({
  navigation,
  route,
}: {
  navigation: any;
  route: any;
}) => {
  const {
    orderInfo,
    retailerInfo,
    paymentTypes,
    historyFlag = '0',
  }: {
    orderInfo: DistPendingRtlrOrderDetails;
    retailerInfo: DistPendingRtlrDetails;
    paymentTypes: PaymentTypeDetails[];
    historyFlag?: string;
  } = route.params;

  const dispatch = useDispatch<AppDispatch>();

  // Repositories and Use Cases
  const sakshamOrderApprovalRepository = new SakshamOrderApprovalRepository();
  const sakshamCreateInvoiceRepository = new SakshamCreateInvoiceRepository();
  const getInvoiceDetailsUseCase = new GetInvoiceDetailsUseCase(
    sakshamCreateInvoiceRepository,
  );
  const distApprovalVr1UseCase = new DistApprovalVr1UseCase(
    sakshamOrderApprovalRepository,
  );
  const validateAndInsertOrderUseCase = new ValidateAndInsertOrderUseCase(
    sakshamOrderApprovalRepository,
  );
  const getBilltoUseCase = new GetBilltoUseCase(sakshamOrderApprovalRepository);
  const getTPUseCase = new GetTPUseCase(sakshamOrderApprovalRepository);
  const getSubDUseCase = new GetSubDUseCase(sakshamOrderApprovalRepository);
  const getLovOrderTypeUseCase = new GetLovOrderTypeUseCase(
    sakshamOrderApprovalRepository,
  );
  const getLovPaymentMethodUseCase = new GetLovPaymentMethodUseCase(
    sakshamOrderApprovalRepository,
  );
  const getChqUseCase = new GetChqUseCase(sakshamOrderApprovalRepository);
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);

  // State Management
  const [isLoading, setIsLoading] = useState(false);
  const [displayId, setDisplayId] = useState('');
  const [status, setStatus] = useState('');
  const [orderDetails, setOrderDetails] = useState<ExtendedOrderDetails[]>([]);
  const [totalOrderValue, setTotalOrderValue] = useState(0);
  const [selectedBillTo, setSelectedBillTo] = useState<BilltoListItem | null>(
    null,
  );
  const [selectedBillToName, setSelectedBillToName] = useState('');
  const [displayMapd, setDisplayMapd] = useState(false);
  const [selectedOrderType, setSelectedOrderType] =
    useState<LovOrderTypeItem | null>(null);
  const [selectedPaymentMethod, setSelectedPaymentMethod] =
    useState<LovPaymentMethodItem | null>(null);
  const [selectedCheque, setSelectedCheque] = useState<ChqListItem | null>(
    null,
  );
  const [thirdPartyYn, setThirdPartyYn] = useState('N');
  const [selectedThirdParty, setSelectedThirdParty] =
    useState<TPListItem | null>(null);
  const [subDlrYn, setSubDlrYn] = useState('N');
  const [selectedSubDlr, setSelectedSubDlr] = useState<SubDListItem | null>(
    null,
  );

  // Lists
  const [billToList, setBillToList] = useState<BilltoListItem[]>([]);
  const [orderTypeList, setOrderTypeList] = useState<LovOrderTypeItem[]>([]);
  const [paymentMethodList, setPaymentMethodList] = useState<
    LovPaymentMethodItem[]
  >([]);
  const [thirdPartyList, setThirdPartyList] = useState<TPListItem[]>([]);
  const [subDealerList, setSubDealerList] = useState<SubDListItem[]>([]);
  const [chequeList, setChequeList] = useState<ChqListItem[]>([]);

  // Loading states
  const [billToLoading, setBillToLoading] = useState(false);
  const [tpLoading, setTpLoading] = useState(false);
  const [subDLoading, setSubDLoading] = useState(false);
  const [chqLoading, setChqLoading] = useState(false);
  const [orderTypeLoading, setOrderTypeLoading] = useState(false);
  const [paymentMethodLoading, setPaymentMethodLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useFocusEffect(
    useCallback(() => {
      getBillto();
      if (orderInfo) {
        if (orderInfo?.OhId) getInvoiceDetails();
        setDisplayId(orderInfo?.OhDisplayId || '');
      }
    }, []),
  );

  // Monitor orderDetails changes for debugging
  useEffect(() => {
    console.log('orderDetails state changed:', orderDetails);
    console.log('Total order value:', totalOrderValue);
  }, [orderDetails, totalOrderValue]);

  const actualTotal = (
    skuDnp: number,
    skuNop: number,
    skuDiscountAmt: number,
    skuGstRate: number,
  ) => {
    // Ensure all values are valid numbers with fallbacks
    const dnp = Number(skuDnp) || 0;
    const nop = Number(skuNop) || 0;
    const discount = Number(skuDiscountAmt) || 0;
    const gstRate = Number(skuGstRate) || 0;
    const basePrice = dnp - discount;
    const gstAmount = basePrice * (gstRate / 100);
    const totalPerUnit = basePrice + gstAmount;
    const total = nop * totalPerUnit;
    return isNaN(total) ? 0 : total;
  };

  const getInvoiceDetails = async () => {
    try {
      setIsLoading(true);
      const params: IGetInvoiceDetailsParams = {
        oh_id: orderInfo.OhId || '',
      };
      const res = await getInvoiceDetailsUseCase.execute(params);
      if (res && res.OrderDetails) {
        const cartArrayData = res.OrderDetails.map((item: any) => ({
          ...item,
          removeItem: false,
          totalItemVal: (
            Number(item.od_sku_dnp || 0) * Number(item.od_nop_rtlr || 0)
          ).toFixed(2),
        }));

        console.log('Processed cartArrayData:', cartArrayData);
        setOrderDetails(cartArrayData);

        let total = cartArrayData.reduce(
          (sum: number, item: any) =>
            sum +
            actualTotal(
              Number(item.od_sku_dnp || 0),
              Number(item.od_nop_rtlr || 0),
              Number(item.od_sku_discount_percent || 0),
              Number(item.od_sku_gst_rate || 0),
            ),
          0,
        );
        setTotalOrderValue(Number(total.toFixed(2)));
      }
      setStatus(res.OrderHeader[0].OhStatus || '');
    } catch (error) {
      console.log('error ===> ', error);
    } finally {
      setIsLoading(false);
    }
  };

  const skuChange = (item: any, value: string) => {
    const newNop = Number(value) || 0;
    const orderNopStep = item.order_nop_step || 1;
    const skuDescription = item.sku_desc || '';
    const skuCode = item.od_sku_code || '';

    if (newNop % orderNopStep !== 0) {
      dispatch(
        showAlertWithCallbacks({
          isVisible: true,
          headerText: `${skuDescription} (${skuCode})`,
          subHeaderText: `Please enter multiply of ${orderNopStep}`,
          confirmActionButtonText: 'OK',
          skipButtonText: '',
          allowSkip: false,
          iconName: 'alert',
          onConfirm: () => {
            dispatch(hideAlert());
          },
        }) as any,
      );
      return;
    }

    const updatedOrderDetails = orderDetails.map(orderItem => {
      const itemSkuCode = orderItem.od_sku_code;
      const targetSkuCode = item.od_sku_code;

      if (itemSkuCode === targetSkuCode) {
        return {
          ...orderItem,
          od_nop_rtlr: newNop,
          totalItemVal: (Number(orderItem.od_sku_dnp) * newNop).toFixed(2),
        } as typeof orderItem;
      }
      return orderItem;
    });

    setOrderDetails(updatedOrderDetails);

    // Calculate total using the updated order details
    let total = updatedOrderDetails.reduce(
      (sum: number, orderItem: any) =>
        sum +
        actualTotal(
          Number(orderItem.od_sku_dnp || 0),
          Number(orderItem.od_nop_rtlr || 0),
          Number(orderItem.od_sku_discount_percent || 0),
          Number(orderItem.od_sku_gst_rate || 0),
        ),
      0,
    );
    setTotalOrderValue(Number(total.toFixed(2)));
  };

  const addItem = (item: any) => {
    console.log('addItem called with:', item);
    console.log('Current orderDetails before update:', orderDetails);

    const updatedOrderDetails = orderDetails.map(orderItem => {
      const itemSkuCode = orderItem.od_sku_code;
      const targetSkuCode = item.od_sku_code;

      if (itemSkuCode === targetSkuCode) {
        const currentNop = orderItem.od_nop_rtlr || 0;
        const orderNopStep = orderItem.order_nop_step || 1;
        const newNop = currentNop + Number(orderNopStep);

        console.log(
          `Updating item ${itemSkuCode}: currentNop=${currentNop}, orderNopStep=${orderNopStep}, newNop=${newNop}`,
        );

        return {
          ...orderItem,
          od_nop_rtlr: newNop,
          totalItemVal: (Number(orderItem.od_sku_dnp) * newNop).toFixed(2),
        } as ExtendedOrderDetails;
      }
      return orderItem;
    });

    console.log('Updated orderDetails:', updatedOrderDetails);
    setOrderDetails(updatedOrderDetails as ExtendedOrderDetails[]);

    // Calculate total using the updated order details
    let total = updatedOrderDetails.reduce(
      (sum: number, orderItem: any) =>
        sum +
        actualTotal(
          Number(orderItem.od_sku_dnp || 0),
          Number(orderItem.od_nop_rtlr || 0),
          Number(orderItem.od_sku_discount_percent || 0),
          Number(orderItem.od_sku_gst_rate || 0),
        ),
      0,
    );
    console.log('Calculated total:', total);
    setTotalOrderValue(Number(total.toFixed(2)));
  };

  const removeItem = (item: any) => {
    console.log('removeItem called with:', item);
    console.log('Current orderDetails before update:', orderDetails);

    const updatedOrderDetails = orderDetails.map(orderItem => {
      const itemSkuCode = orderItem.od_sku_code;
      const targetSkuCode = item.od_sku_code;

      if (itemSkuCode === targetSkuCode) {
        const currentNop = orderItem.od_nop_rtlr || 0;
        const orderNopStep = orderItem.order_nop_step || 1;
        const newNop = Math.max(0, currentNop - Number(orderNopStep));

        console.log(
          `Updating item ${itemSkuCode}: currentNop=${currentNop}, orderNopStep=${orderNopStep}, newNop=${newNop}`,
        );

        return {
          ...orderItem,
          od_nop_rtlr: newNop,
          totalItemVal: (Number(orderItem.od_sku_dnp) * newNop).toFixed(2),
        } as ExtendedOrderDetails;
      }
      return orderItem;
    });

    console.log('Updated orderDetails:', updatedOrderDetails);
    setOrderDetails(updatedOrderDetails as ExtendedOrderDetails[]);

    // Calculate total using the updated order details
    let total = updatedOrderDetails.reduce(
      (sum: number, orderItem: any) =>
        sum +
        actualTotal(
          Number(orderItem.od_sku_dnp || 0),
          Number(orderItem.od_nop_rtlr || 0),
          Number(orderItem.od_sku_discount_percent || 0),
          Number(orderItem.od_sku_gst_rate || 0),
        ),
      0,
    );
    console.log('Calculated total:', total);
    setTotalOrderValue(Number(total.toFixed(2)));
  };

  const getBillto = async () => {
    try {
      setBillToLoading(true);
      const params: IGetBilltoParams = {
        DealerCode: retailerInfo.DealerCode,
      };
      const res = await getBilltoUseCase.execute(params);
      setBillToList(res.BillToList || []);

      if (res && res.BillToList && res.BillToList.length === 1) {
        setSelectedBillTo(res.BillToList[0]);
        setSelectedBillToName(res.BillToList[0].Val);
        checkBillTo(res.BillToList[0]);
      }
    } catch (error) {
      console.log('error ===> ', error);
    } finally {
      setBillToLoading(false);
    }
  };

  const checkBillTo = (billTo: BilltoListItem) => {
    if (!billTo) {
      setDisplayMapd(false);
      setSelectedOrderType(null);
    } else {
      const billToParts = billTo.Code.split('|');
      if (billToParts[3] && billToParts[3].toLowerCase().includes('mapd')) {
        setDisplayMapd(true);
        getLovOrderType();
      } else {
        setDisplayMapd(false);
        setSelectedOrderType(null);
      }
    }
  };

  const getLovOrderType = async () => {
    try {
      setOrderTypeLoading(true);
      const res = await getLovOrderTypeUseCase.execute();
      setOrderTypeList(res.LovOrderTypeList || []);
    } catch (error) {
      console.log('error ===> ', error);
    } finally {
      setOrderTypeLoading(false);
    }
  };

  const getOrderTypeValidation = (orderType: LovOrderTypeItem) => {
    if (orderType?.LovValue === 'MAPD Cheques Details') {
      getLovPaymentMethod();
    } else if (orderType?.LovValue === 'TPC Details') {
      setThirdPartyYn('Y');
      getTP();
    } else if (orderType?.LovValue === 'Sub Dlr MAPD Cheques Details') {
      setSubDlrYn('Y');
      getLovPaymentMethod();
      getSubD();
    }
  };

  const getLovPaymentMethod = async () => {
    try {
      setPaymentMethodLoading(true);
      const params: IGetLovPaymentMethodParams = {
        DealerCode: retailerInfo.DealerCode,
        BillTo: selectedBillTo?.Code || '',
      };
      const res = await getLovPaymentMethodUseCase.execute(params as any);
      setPaymentMethodList(res.LovPaymentMethodList || []);
    } catch (error) {
      console.log('error ===> ', error);
    } finally {
      setPaymentMethodLoading(false);
    }
  };

  const getTP = async () => {
    try {
      setTpLoading(true);
      const params: IGetTPParams = {
        Billto: selectedBillTo?.Code.split('|')[0] || '',
        // Billto: '569184',
        keyword: '',
      };
      const res = await getTPUseCase.execute(params);
      setThirdPartyList(res.TPList || []);
    } catch (error) {
      console.log('error ===> ', error);
    } finally {
      setTpLoading(false);
    }
  };

  const getSubD = async () => {
    try {
      setSubDLoading(true);
      const params: IGetSubDParams = {
        DealerCode: retailerInfo.DealerCode,
        // DealerCode: '100640',
        keyword: '',
      };
      const res = await getSubDUseCase.execute(params);
      setSubDealerList(res.SubDList || []);
      getLovPaymentMethod();
    } catch (error) {
      console.log('error ===> ', error);
    } finally {
      setSubDLoading(false);
    }
  };

  const getChequeList = async () => {
    try {
      setChqLoading(true);
      const params: IGetChqParams = {
        Billto: selectedBillTo?.Code.split('|')[0] || '',
        keyword: '',
      };
      const res = await getChqUseCase.execute(params);
      setChequeList(res.ChqList || []);
    } catch (error) {
      console.log('error ===> ', error);
    } finally {
      setChqLoading(false);
    }
  };

  const validateForm = (flag: string) => {
    if (flag === 'A') {
      if (!selectedBillTo) {
        CommonToastModel('error', 'Please Select Bill To.', 3000);
        return false;
      }

      if (displayMapd) {
        if (!selectedOrderType) {
          CommonToastModel('error', 'Please Select Order Type.', 3000);
          return false;
        }

        if (selectedOrderType?.LovValue === 'MAPD Cheques Details') {
          if (!selectedPaymentMethod) {
            CommonToastModel('error', 'Please Select Payment Method.', 3000);
            return false;
          }
          if (selectedPaymentMethod?.LovValue === 'CHEQUE' && !selectedCheque) {
            CommonToastModel('error', 'Please Select Cheque.', 3000);
            return false;
          }
          if (!thirdPartyYn) {
            CommonToastModel('error', 'Please Select Third Party(Y/N).', 3000);
            return false;
          }
          if (thirdPartyYn === 'Y' && !selectedThirdParty) {
            CommonToastModel('error', 'Please Select Third Party.', 3000);
            return false;
          }
        }

        if (selectedOrderType?.LovValue === 'TPC Details') {
          if (!thirdPartyYn) {
            CommonToastModel('error', 'Please Select Third Party(Y/N).', 3000);
            return false;
          }
          if (thirdPartyYn === 'Y' && !selectedThirdParty) {
            CommonToastModel('error', 'Please Select Third Party.', 3000);
            return false;
          }
        }

        if (selectedOrderType?.LovValue === 'Sub Dlr MAPD Cheques Details') {
          if (!selectedPaymentMethod) {
            CommonToastModel('error', 'Please Select Payment Method.', 3000);
            return false;
          }
          if (selectedPaymentMethod?.LovValue === 'CHEQUE' && !selectedCheque) {
            CommonToastModel('error', 'Please Select Cheque.', 3000);
            return false;
          }
          if (!subDlrYn) {
            CommonToastModel('error', 'Please Select Sub-Dealer(Y/N).', 3000);
            return false;
          }
          if (subDlrYn === 'Y' && !selectedSubDlr) {
            CommonToastModel('error', 'Please Select Sub-Dealer.', 3000);
            return false;
          }
        }
      }
    }
    return true;
  };

  const orderConfirmation = async (flag: string) => {
    if (!validateForm(flag)) return;
    const title = flag === 'A' ? 'ORDER APPROVE' : 'ORDER REJECT';
    dispatch(
      showAlertWithCallbacks({
        isVisible: true,
        headerText: title,
        subHeaderText: 'Are you sure to submit?',
        confirmActionButtonText: 'Confirm',
        skipButtonText: 'Cancel',
        allowSkip: true,
        iconName: 'alert',
        onConfirm: () => {
          if (flag === 'R') {
            orderConfirmationAPI(flag);
          } else if (flag === 'A') {
            validateAndInsertOrder(flag);
          }
          dispatch(hideAlert());
        },
        onSkip: () => {
          dispatch(hideAlert());
        },
      }) as any,
    );
  };

  const orderConfirmationAPI = async (flag: string) => {
    try {
      setIsSubmitting(true);
      const userDetails = await getUserDetailsUseCase.execute();
      const info = {
        oh_id: orderInfo.OhId || '',
        oh_status: 'Dist_Rejected',
        oh_pmt_mode: '',
        oh_dist_update_by: userDetails?.userId || '',
        dist_approval_dtls: orderDetails.map(item => ({
          od_sku_code: item.od_sku_code || '',
          od_sku_dnp: item.od_sku_dnp || 0,
          od_sku_mrp: item.od_sku_mrp || 0,
          od_sku_discount_percent: item.od_sku_discount_percent || 0,
          od_sku_gst_rate: item.od_sku_gst_rate || 0,
          od_nop_rtlr: item.od_nop_rtlr || 0,
          od_nop_dist: 0,
        })),
      };
      console.log('info===> ', info);
      const res = await distApprovalVr1UseCase.execute({
        dist_code: userDetails?.default_dlr_code || '',
        jsonstr: JSON.stringify(info),
      });
      if (res?.ValidUserYN === 'Y') {
        if (res?.NoOfRecord > 0) {
          CommonToastModel('success', res.Msg || 'Order rejected successfully');
          navigation.goBack();
        } else {
          CommonToastModel('error', res.Msg || 'Failed to reject order');
        }
      } else {
        CommonToastModel('error', res.Msg || 'Failed to reject order');
      }
      dispatch(hideAlert());
      setIsSubmitting(false);
    } catch (error) {
      console.log('error ===> ', error);
      dispatch(hideAlert());
      setIsSubmitting(false);
    } finally {
      dispatch(hideAlert());
      setIsSubmitting(false);
    }
  };

  const validateAndInsertOrder = async (flag: string) => {
    try {
      setIsSubmitting(true);
      const userDetails = await getUserDetailsUseCase.execute();
      const billToParts = selectedBillTo?.Code.split('|') || [];
      console.log('billToParts===> ', billToParts);
      const validOrderDetails = orderDetails.filter(item => !item.removeItem);
      const info = {
        oh_id: orderInfo.OhId || '',
        oh_session_guid: '',
        oh_dlr_code: userDetails?.dealerCode || '',
        oh_depot_code: billToParts[1] || '',
        oh_bill_to: selectedBillTo?.Code || '',
        oh_cr_limit: 0,
        oh_cr_days: 0,
        oh_os: 0,
        oh_os_over_cr_days: 0,
        oh_pmt_term: billToParts[3] || '',
        oh_pmt_mode: selectedPaymentMethod?.LovCode || '',
        oh_chq: selectedCheque?.MmcChequeNo || '',
        oh_tp_yn: thirdPartyYn,
        oh_tp: selectedThirdParty?.DdlId || '',
        oh_sub_dealer_yn: subDlrYn,
        oh_sub_dealer: selectedSubDlr?.SddlId || '',
        created_user: userDetails?.userId || '',
        order_ids: '',
        status: 0,
        scheduledYN: 'Y',
        orderType: selectedOrderType?.LovCode || '',
        scheduledOn: '',
        scheduledOnDate: '',
        scheduledOnTime: '',
        listOrderDetails: validOrderDetails.map(item => {
          const mappedItem = {
            od_sku_id: item.sku_id || '',
            od_sku_code: item.od_sku_code || '',
            od_sku_dnp: Number(item.od_sku_dnp || 0),
            od_sku_mrp: Number(item.od_sku_mrp || 0),
            od_sku_discount_percent: Number(item.od_sku_discount_percent || 0),
            od_sku_gst_rate: Number(item.od_sku_gst_rate || 0),
            od_nop_rtlr: Number(item.od_nop_rtlr || 0),
            od_nop_dist: Number(item.od_nop_dist || 0),
          };
          return mappedItem;
        }),
      };
      const params: IValidateAndInsertOrderParams = {
        OrderJson: JSON.stringify(info),
      };
      console.log('params===> ', params);
      const res = await validateAndInsertOrderUseCase.execute(params);
      if (res?.ValidUserYN === 'Y') {
        if (res?.NoOfRecord > 0) {
          CommonToastModel('success', res.Msg || 'Order approved successfully');
          navigation.goBack();
        } else {
          CommonToastModel('error', res.Msg || 'Failed to approve order');
        }
      } else {
        CommonToastModel('error', res.Msg || 'Invalid User');
      }
      dispatch(hideAlert());
      setIsSubmitting(false);
    } catch (error) {
      console.log('error ===> ', error);
      dispatch(hideAlert());
      setIsSubmitting(false);
    } finally {
      dispatch(hideAlert());
      setIsSubmitting(false);
    }
  };

  return (
    <View style={styles.container}>
      <CustomInnerPageHeader
        navigation={navigation}
        headerTitle={historyFlag === '0' ? displayId : 'Order History'}
        borderRadius={10}
      />

      <View style={{ marginHorizontal: 10, marginVertical: 10 }}>
        {/* Retailer Info Card */}
        {/* <SakshamOrderApprovalCard
          item={retailerInfo}
          showNavigateIcon={false}
        /> */}
        {/* Input Form */}
        <CustomCards>
          <View style={styles.cardContent}>
            <View style={styles.inputItem}>
              <CustomDropdown
                dataList={billToList || []}
                label="Bill To"
                setSelectedValue={(val: any) => {
                  if (val) {
                    setSelectedBillTo(val);
                    setSelectedBillToName(val.Val || '');
                    checkBillTo(val);
                  }
                }}
                selectedValue={
                  (billToList?.length > 0 &&
                    billToList.find(
                      item => item.Code === selectedBillTo?.Code,
                    )) ||
                  null
                }
                requiredStar={true}
                lovValue="Val"
                error=""
                showLoaderContent={billToLoading}
                readOnly={billToLoading}
              />
            </View>

            {displayMapd && selectedBillTo && (
              <>
                <View style={styles.inputItem}>
                  <CustomDropdown
                    dataList={orderTypeList || []}
                    label="Order Type"
                    setSelectedValue={(val: any) => {
                      setSelectedOrderType(val || null);
                      getOrderTypeValidation(val);
                    }}
                    selectedValue={
                      (orderTypeList?.length > 0 &&
                        orderTypeList.find(
                          item => item.LovCode === selectedOrderType?.LovCode,
                        )) ||
                      null
                    }
                    requiredStar={true}
                    lovValue="LovValue"
                    error=""
                    showLoaderContent={orderTypeLoading}
                    readOnly={orderTypeLoading}
                  />
                </View>

                {selectedOrderType?.LovValue === 'MAPD Cheques Details' && (
                  <>
                    <View style={styles.inputItem}>
                      <CustomDropdown
                        dataList={paymentMethodList || []}
                        label="Payment Method"
                        setSelectedValue={(val: any) => {
                          setSelectedPaymentMethod(val || null);
                          if (val?.LovCode === 'CHEQUE') {
                            getChequeList();
                          }
                        }}
                        selectedValue={
                          (paymentMethodList?.length > 0 &&
                            paymentMethodList.find(
                              item =>
                                item.LovCode ===
                                selectedPaymentMethod?.LovCode &&
                                item.LovValue ===
                                selectedPaymentMethod?.LovValue,
                            )) ||
                          null
                        }
                        requiredStar={true}
                        lovValue="LovValue"
                        error=""
                        showLoaderContent={paymentMethodLoading}
                        readOnly={paymentMethodLoading}
                      />
                    </View>

                    {selectedPaymentMethod?.LovValue === 'CHEQUE' && (
                      <View style={styles.inputItem}>
                        <CustomDropdown
                          dataList={chequeList || []}
                          label="Cheque"
                          setSelectedValue={(val: any) => {
                            setSelectedCheque(val || null);
                          }}
                          selectedValue={
                            (chequeList?.length > 0 &&
                              chequeList.find(
                                item =>
                                  item.MmcChequeNo ===
                                  selectedCheque?.MmcChequeNo,
                              )) ||
                            null
                          }
                          requiredStar={true}
                          lovValue="MmcChequeNo"
                          error=""
                          showLoaderContent={chqLoading}
                          readOnly={chqLoading}
                        />
                      </View>
                    )}

                    <View style={styles.inputItem}>
                      <CustomDropdown
                        dataList={[
                          { value: 'Y', label: 'YES' },
                          { value: 'N', label: 'NO' },
                        ]}
                        label="Third Party(Y/N)"
                        setSelectedValue={(val: any) => {
                          setThirdPartyYn(val?.value || '');
                          if (val?.value === 'Y') {
                            getTP();
                          }
                        }}
                        selectedValue={
                          thirdPartyYn
                            ? {
                              value: thirdPartyYn,
                              label: thirdPartyYn === 'Y' ? 'YES' : 'NO',
                            }
                            : null
                        }
                        requiredStar={true}
                        lovValue="label"
                        error=""
                        showLoaderContent={false}
                        readOnly={false}
                      />
                    </View>
                    {thirdPartyYn === 'Y' && (
                      <View style={styles.inputItem}>
                        <CustomDropdown
                          dataList={thirdPartyList || []}
                          label="Third Party"
                          setSelectedValue={(val: any) => {
                            setSelectedThirdParty(val);
                          }}
                          selectedValue={
                            (thirdPartyList?.length > 0 &&
                              thirdPartyList.find(
                                item =>
                                  item.DdlId === selectedThirdParty?.DdlId,
                              )) ||
                            null
                          }
                          requiredStar={true}
                          lovValue="DdlAddress1"
                          error=""
                          showLoaderContent={tpLoading}
                          readOnly={tpLoading}
                        />
                      </View>
                    )}
                  </>
                )}

                {selectedOrderType?.LovValue === 'TPC Details' && (
                  <>
                    <View style={styles.inputItem}>
                      <CustomDropdown
                        dataList={[{ value: 'Y', label: 'YES' }]}
                        label="Third Party(Y/N)"
                        setSelectedValue={(val: any) => {
                          setThirdPartyYn('Y');
                          getTP();
                        }}
                        selectedValue={{ value: 'Y', label: 'YES' }}
                        requiredStar={true}
                        lovValue="label"
                        error=""
                        showLoaderContent={false}
                        readOnly={false}
                      />
                    </View>

                    <View style={styles.inputItem}>
                      <CustomDropdown
                        dataList={thirdPartyList || []}
                        label="Third Party"
                        setSelectedValue={(val: any) => {
                          setSelectedThirdParty(val);
                        }}
                        selectedValue={
                          (thirdPartyList?.length > 0 &&
                            thirdPartyList.find(
                              item => item.DdlId === selectedThirdParty?.DdlId,
                            )) ||
                          null
                        }
                        requiredStar={true}
                        lovValue="DdlAddress1"
                        error=""
                        showLoaderContent={tpLoading}
                        readOnly={tpLoading}
                      />
                    </View>
                  </>
                )}

                {selectedOrderType?.LovValue ===
                  'Sub Dlr MAPD Cheques Details' && (
                    <>
                      <View style={styles.inputItem}>
                        <CustomDropdown
                          dataList={paymentMethodList || []}
                          label="Payment Method"
                          setSelectedValue={(val: any) => {
                            setSelectedPaymentMethod(val || null);
                            if (val?.LovCode === 'CHEQUE') {
                              getChequeList();
                            }
                          }}
                          selectedValue={
                            (paymentMethodList?.length > 0 &&
                              paymentMethodList.find(
                                item =>
                                  item.LovCode ===
                                  selectedPaymentMethod?.LovCode &&
                                  item.LovValue ===
                                  selectedPaymentMethod?.LovValue,
                              )) ||
                            null
                          }
                          requiredStar={true}
                          lovValue="LovValue"
                          error=""
                          showLoaderContent={paymentMethodLoading}
                          readOnly={paymentMethodLoading}
                        />
                      </View>

                      {selectedPaymentMethod?.LovValue === 'CHEQUE' && (
                        <View style={styles.inputItem}>
                          <CustomDropdown
                            dataList={chequeList || []}
                            label="Cheque"
                            setSelectedValue={(val: any) => {
                              setSelectedCheque(val || null);
                            }}
                            selectedValue={
                              (chequeList?.length > 0 &&
                                chequeList.find(
                                  item =>
                                    item.MmcChequeNo ===
                                    selectedCheque?.MmcChequeNo,
                                )) ||
                              null
                            }
                            requiredStar={true}
                            lovValue="MmcChequeNo"
                            error=""
                            showLoaderContent={chqLoading}
                            readOnly={chqLoading}
                          />
                        </View>
                      )}

                      <View style={styles.inputItem}>
                        <CustomDropdown
                          dataList={[{ value: 'Y', label: 'YES' }]}
                          label="Sub-Dealer(Y/N)"
                          setSelectedValue={(val: any) => {
                            setSubDlrYn('Y');
                            getSubD();
                          }}
                          selectedValue={{ value: 'Y', label: 'YES' }}
                          requiredStar={true}
                          lovValue="label"
                          error=""
                          showLoaderContent={false}
                          readOnly={false}
                        />
                      </View>

                      <View style={styles.inputItem}>
                        <CustomDropdown
                          dataList={subDealerList || []}
                          label="Sub-Dealer"
                          setSelectedValue={(val: any) => {
                            setSelectedSubDlr(val);
                          }}
                          selectedValue={
                            (subDealerList?.length > 0 &&
                              subDealerList.find(
                                item => item.SddlId === selectedSubDlr?.SddlId,
                              )) ||
                            null
                          }
                          requiredStar={true}
                          lovValue="SddlAccountName"
                          error=""
                          showLoaderContent={subDLoading}
                          readOnly={subDLoading}
                        />
                      </View>
                    </>
                  )}
              </>
            )}

            {!displayMapd && selectedBillTo && (
              <>
                <View style={styles.inputItem}>
                  <CustomDropdown
                    dataList={[
                      { value: 'Y', label: 'YES' },
                      { value: 'N', label: 'NO' },
                    ]}
                    label="Third Party(Y/N)"
                    setSelectedValue={(val: any) => {
                      setThirdPartyYn(val?.value || '');
                      if (val?.value === 'Y') {
                        getTP();
                      }
                    }}
                    selectedValue={
                      thirdPartyYn
                        ? {
                          value: thirdPartyYn,
                          label: thirdPartyYn === 'Y' ? 'YES' : 'NO',
                        }
                        : null
                    }
                    requiredStar={true}
                    lovValue="label"
                    error=""
                    showLoaderContent={false}
                    readOnly={false}
                  />
                </View>

                {thirdPartyYn === 'Y' && (
                  <View style={styles.inputItem}>
                    <CustomDropdown
                      dataList={thirdPartyList || []}
                      label="Third Party"
                      setSelectedValue={(val: any) => {
                        setSelectedThirdParty(val);
                      }}
                      selectedValue={
                        (thirdPartyList?.length > 0 &&
                          thirdPartyList.find(
                            item => item.DdlId === selectedThirdParty?.DdlId,
                          )) ||
                        null
                      }
                      requiredStar={true}
                      lovValue="DdlAddress1"
                      error=""
                      showLoaderContent={tpLoading}
                      readOnly={tpLoading}
                    />
                  </View>
                )}

                <View style={styles.inputItem}>
                  <CustomDropdown
                    dataList={[
                      { value: 'Y', label: 'YES' },
                      { value: 'N', label: 'NO' },
                    ]}
                    label="Sub-Dealer(Y/N)"
                    setSelectedValue={(val: any) => {
                      setSubDlrYn(val?.value || '');
                      if (val?.value === 'Y') {
                        getSubD();
                      }
                    }}
                    selectedValue={
                      subDlrYn
                        ? {
                          value: subDlrYn,
                          label: subDlrYn === 'Y' ? 'YES' : 'NO',
                        }
                        : null
                    }
                    requiredStar={true}
                    lovValue="label"
                    error=""
                    showLoaderContent={false}
                    readOnly={false}
                  />
                </View>

                {subDlrYn === 'Y' && (
                  <View style={styles.inputItem}>
                    <CustomDropdown
                      dataList={subDealerList || []}
                      label="Sub-Dealer"
                      setSelectedValue={(val: any) => {
                        setSelectedSubDlr(val);
                      }}
                      selectedValue={
                        (subDealerList?.length > 0 &&
                          subDealerList.find(
                            item => item.SddlId === selectedSubDlr?.SddlId,
                          )) ||
                        null
                      }
                      requiredStar={true}
                      lovValue="SddlAccountName"
                      error=""
                      showLoaderContent={subDLoading}
                      readOnly={subDLoading}
                    />
                  </View>
                )}
              </>
            )}
          </View>
        </CustomCards>
      </View>

      {isLoading ? (
        <View
          style={{
            marginHorizontal: 10,
            marginTop: 10,
          }}>
          <CustomShimmerEffect
            count={3}
            height={80}
            width="100%"
            borderRadius={10}
            customComponent={<SkuItemShimmer />}
          />
        </View>
      ) : (
        <>
          <ScrollView style={styles.scrollView}>
            {/* Order Details */}
            {orderDetails &&
              orderDetails?.length > 0 &&
              orderDetails?.map((item, index) => {
                return (
                  <OrderApprovalSkuCard
                    key={index}
                    item={item}
                    index={index}
                    addItem={addItem}
                    removeItem={removeItem}
                    skuChange={skuChange}
                  />
                );
              })}
          </ScrollView>
          <SakshamOrderApprovalFooter
            totalOrderValue={totalOrderValue}
            historyFlag={historyFlag}
            status={status}
            onReject={() => orderConfirmation('R')}
            onApprove={() => orderConfirmation('A')}
          />
        </>
      )}

      <CustomSubmitModal
        visible={isSubmitting}
        onRequestClose={() => setIsSubmitting(false)}
        title="Order"
        subtitle="Please wait while we process your order submission request"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
    padding: 10,
  },
  inputItem: {
    marginBottom: 10,
  },
  cardContent: {
    padding: 15,
  },
});

export default SakshamOrderApproveReject;
