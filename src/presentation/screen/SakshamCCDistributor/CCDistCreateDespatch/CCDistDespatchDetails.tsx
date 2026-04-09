import React, { useCallback, useState } from 'react';
import { View } from 'react-native';
import CustomInnerPageHeader from '../../../components/Header/CustomInnerPageHeader';
import { CCDistDespatchHistoryRepository } from '../../../../infrastructure/repositories/SakshamCCDistributor/CCDistDespatchHistoryRepository';
import { DespatchGetDetailUseCase } from '../../../../domain/useCases/SakshamCCDistributor/DespatchGetDetailUseCase';
import { CCDistOrderEntryRepository } from '../../../../infrastructure/repositories/SakshamCCDistributor/CCDistOrderEntryRepository';
import { InvoiceInsertUpdateUseCase } from '../../../../domain/useCases/SakshamCCDistributor/InvoiceInsertUpdateUseCase';
import { useFocusEffect } from '@react-navigation/native';
import { CCDistDespatchCartListItem } from '../../../../domain/entities/SakshamCCDistributor/CCDistDespatchCartList.entities';
import CustomFlatList from '../../../components/CustomFlatList';
import { useSearchAndLoadMore } from '../../../hooks/useSearchAndLoadMore';
import { Colors, Fonts } from '../../../theme/theme';
import CartListItem from '../Components/CCDistCreateDespatch/CartListItem';
import DespatchHeaderCard from '../Components/CCDistCreateDespatch/DespatchHeaderCard';
import CustomButton from '../../../components/AllInputs/CustomButtons';
import CCDistDespatchDetailsShimmer, {
  CartItemShimmer,
} from '../Components/CCDistCreateDespatch/CCDistDespatchDetailsShimmer';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '../../../store';
import {
  showAlertWithCallbacks,
  hideAlert,
} from '../../../store/reducers/alertSlice';
import { CommonToastModel } from '../../../utils/ToastMessageModel';
import CustomSubmitModal from '../../../components/CustomSubmitModal';
import moment from 'moment';
import { GetUserDetailsUseCase } from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import { AuthRepository } from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';

const CCDistDespatchDetails = ({
  navigation,
  route,
}: {
  navigation: any;
  route: any;
}) => {
  const { dealerKey, despatch } = route.params;
  const dispatch = useDispatch<AppDispatch>();
  const ccDistDespatchHistoryRepository = new CCDistDespatchHistoryRepository();
  const despatchGetDetailUseCase = new DespatchGetDetailUseCase(
    ccDistDespatchHistoryRepository,
  );
  const ccdistOrderEntryRepository = new CCDistOrderEntryRepository();
  const invoiceInsertUpdateUseCase = new InvoiceInsertUpdateUseCase(
    ccdistOrderEntryRepository,
  );
  const [cartArray, setCartArray] = useState<any[]>([]);
  const [retailerDetails, setRetailerDetails] = useState<any>({});
  const [totalOrderValue, setTotalOrderValue] = useState(0);
  const [status, setStatus] = useState('N');
  const [isLoading, setIsLoading] = useState(true);
  const [isApiCall, setIsApiCall] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { loadMoreData, hasMore, loadMore, resetLoadMore } = useSearchAndLoadMore(
    cartArray,
    [],
    {
      itemsPerPage: 10,
      initialPage: 1,
      onlyLoadMore: true,
    },
  );
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);

  useFocusEffect(
    useCallback(() => {
      fetchDetails();
      return () => {
        setIsLoading(true);
        setIsApiCall(false);
        setCartArray([]);
        setRetailerDetails({});
        setTotalOrderValue(0);
        resetLoadMore();
      };
    }, []),
  );

  const actualTotal = (
    skuDnp: number,
    skuNop: number,
    skuDiscountAmt: number,
    skuGstRate: number,
  ): number => {
    return (
      Number(skuNop) *
      (Number(skuDnp) -
        Number(skuDiscountAmt) +
        (Number(skuDnp) - Number(skuDiscountAmt)) * (Number(skuGstRate) / 100))
    );
  };

  const fetchDetails = async () => {
    setIsLoading(true);
    setIsApiCall(true);
    try {
      const params = {
        hdr_id: String(despatch.IhInvoiceId),
        url: '',
      };
      const res = await despatchGetDetailUseCase.execute(params);
      if (res) {
        const cart = res.CartList.map((item: CCDistDespatchCartListItem) => ({
          item,
          nop: item.IdNop,
          totalItemVal: actualTotal(
            item.SkuDnp,
            item.IdNop,
            item.SkuDisc,
            item.SkuGstRate,
          ),
          order_nop_step: item.OrderNopStep,
        }));
        setCartArray(cart);
        setRetailerDetails(res.RetailerDetails[0] || {});
        setStatus(
          (res.RetailerDetails[0] && res.RetailerDetails[0].IhConfirmedYn) ||
          'N',
        );
        setTotalOrderValue(
          cart.reduce(
            (sum: number, item: any) => sum + Number(item.totalItemVal),
            0,
          ),
        );
      }
    } catch (e) {
      // handle error
      console.log(e);
    }
    setIsLoading(false);
  };

  const addItem = (cartObj: any) => {
    const updatedCart = cartArray.map((cartItem: any) => {
      if (cartItem.item.SkuCode === cartObj.item.SkuCode) {
        const newNop = cartItem.nop + cartItem.order_nop_step;
        const newTotal = actualTotal(
          cartItem.item.SkuDnp,
          newNop,
          cartItem.item.SkuDisc,
          cartItem.item.SkuGstRate,
        );
        return { ...cartItem, nop: newNop, totalItemVal: newTotal };
      }
      return cartItem;
    });
    setCartArray(updatedCart);
    setTotalOrderValue(
      updatedCart.reduce(
        (sum: number, item: any) => sum + Number(item.totalItemVal),
        0,
      ),
    );
  };

  const removeItem = (cartObj: any) => {
    let updatedCart = cartArray.map((cartItem: any) => {
      if (cartItem.item.SkuCode === cartObj.item.SkuCode) {
        const newNop = Math.max(cartItem.nop - cartItem.order_nop_step, 0);
        const newTotal = actualTotal(
          cartItem.item.SkuDnp,
          newNop,
          cartItem.item.SkuDisc,
          cartItem.item.SkuGstRate,
        );
        return { ...cartItem, nop: newNop, totalItemVal: newTotal };
      }
      return cartItem;
    });
    updatedCart = updatedCart.filter((item: any) => item.nop > 0);
    setCartArray(updatedCart);
    setTotalOrderValue(
      updatedCart.reduce(
        (sum: number, item: any) => sum + Number(item.totalItemVal),
        0,
      ),
    );
  };

  const onNopChange = (cartObj: any, value: string) => {
    const newNop = Number(value) || 0;
    const updatedCart = cartArray.map((cartItem: any) => {
      if (cartItem.item.SkuCode === cartObj.item.SkuCode) {
        const newTotal = actualTotal(
          cartItem.item.SkuDnp,
          newNop,
          cartItem.item.SkuDisc,
          cartItem.item.SkuGstRate,
        );
        return { ...cartItem, nop: newNop, totalItemVal: newTotal };
      }
      return cartItem;
    });
    setCartArray(updatedCart);
    setTotalOrderValue(
      updatedCart.reduce(
        (sum: number, item: any) => sum + Number(item.totalItemVal),
        0,
      ),
    );
  };

  const checkOutPopUp = async (flag: string) => {
    console.log('checkOutPopUp ===>', flag);
    const validCartItems = cartArray.filter(item => item.nop > 0);
    if (validCartItems.length === 0) {
      CommonToastModel('error', 'No items in cart to submit', 3000);
      return;
    }
    console.log('validCartItems ===>', validCartItems);
    const userDetails = await getUserDetailsUseCase.execute();

    const Info: any = {};
    Info.hdr_id = despatch.IhInvoiceId;
    Info.sd_id = retailerDetails.ih_retailer_code;
    Info.dist_code = userDetails?.default_dlr_code || '';
    Info.rtlr_code = retailerDetails.ih_retailer_code;
    Info.invoice_id = despatch.IhInvoiceId;
    Info.inv_no = despatch.IhInvoiceDisplayId;
    Info.inv_date = moment(retailerDetails.IhInvoiceDate).format('DD-MM-YYYY');
    Info.confirmed_yn = flag;
    Info.invoice_entry_dtl = [];
    console.log('Info ===>', JSON.stringify(Info));

    validCartItems.forEach(item => {
      Info.invoice_entry_dtl.push({
        id_sku_code: item.item.SkuCode,
        id_sku_dnp: item.item.SkuDnp,
        id_sku_discount_percent: item.item.SkuDisc || 0,
        id_sku_gst_rate: item.item.SkuGstRate || 0,
        od_nop_rtlr: item.nop,
      });
    });

    console.log('Info ===>', JSON.stringify(Info));

    if (flag === 'N') {
      dispatch(
        showAlertWithCallbacks({
          isVisible: true,
          headerText: 'ORDER ENTRY',
          subHeaderText: 'Are you sure to submit this order?',
          confirmActionButtonText: 'Yes',
          skipButtonText: 'No',
          allowSkip: true,
          iconName: 'alert',
          onConfirm: () => {
            checkOutAPI(JSON.stringify(Info));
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
          skipButtonText: 'No',
          allowSkip: true,
          iconName: 'alert',
          onConfirm: () => {
            checkOutAPI(JSON.stringify(Info));
          },
          onSkip: () => {
            dispatch(hideAlert());
          },
        }) as any,
      );
    }
  };

  const checkOutAPI = async (json_data: string) => {
    try {
      setIsSubmitting(true);
      const params = {
        jsonstr: json_data,
      };
      const res = await invoiceInsertUpdateUseCase.execute(params);
      console.log('CCInvoiceInsertUpdate: ', res);

      if (res) {
        if (res.ValidUserYN === 'Y') {
          if (res.NoOfRecord > 0) {
            CommonToastModel(
              'success',
              res.Msg || 'Order submitted successfully',
              3000,
            );
            navigation.goBack();
          } else {
            CommonToastModel(
              'error',
              res.Msg || 'Order submission failed',
              3000,
            );
          }
        } else {
          CommonToastModel('error', res.Msg || 'Invalid user', 3000);
        }
      } else {
        CommonToastModel('error', 'Something went wrong', 3000);
      }
      setIsSubmitting(false);
      dispatch(hideAlert());
    } catch (err: any) {
      console.log('Error in checkOutAPI:', err);
      setIsSubmitting(false);
      dispatch(hideAlert());
    } finally {
      setIsSubmitting(false);
      dispatch(hideAlert());
    }
  };

  return (
    <View style={{ flex: 1 }}>
      <CustomInnerPageHeader
        navigation={navigation}
        headerTitle={'Despatch Details'}
        borderRadius={10}
      />

      {isLoading ? (
        <CCDistDespatchDetailsShimmer />
      ) : (
        <>
          <DespatchHeaderCard retailerDetails={retailerDetails} />
          <CustomFlatList
            data={loadMoreData}
            contentContainerStyle={{
              paddingBottom: 50,
              paddingTop: 10,
              paddingHorizontal: 10,
            }}
            keyExtractor={(cartObj: any) => cartObj.item.SkuCode}
            renderItem={({ item: cartObj }: { item: any }) => (
              <CartListItem
                cartObj={cartObj}
                addItem={addItem}
                removeItem={removeItem}
                onNopChange={onNopChange}
              />
            )}
            onEndReached={loadMore}
            hasMore={hasMore}
            isApiCall={isApiCall}
            showShimmer={true}
            shimmerComponent={<CartItemShimmer />}
          />
          {status === 'N' && (
            <CustomButton
              title="SUBMIT"
              onPress={() => checkOutPopUp('N')}
              isAPICall={isSubmitting}
              disabled={isSubmitting}
              radius={0}
              fontSize={14}
              paddingVertical={14}
              paddingHorizontal={0}
              type="Flat"
              bgColor={Colors.primary_shades_bg_4}
              useGradient={true}
              gradientColors={[
                Colors.primary_shades_bg_3,
                Colors.primary_shades_bg_5,
              ]}
              iconName="send-o"
              iconFamily="FontAwesome"
              iconPosition="left"
            />
          )}
        </>
      )}
      <CustomSubmitModal
        visible={isSubmitting}
        onRequestClose={() => setIsSubmitting(false)}
        title="Despatch"
        subtitle="Please wait while we process your despatch submission request"
      />
    </View>
  );
};

export default CCDistDespatchDetails;
