import React, { useCallback, useState } from 'react';
import { Alert } from 'react-native';
import { SakshamDiscountRepository } from '../../../../infrastructure/repositories/SakshamCCDistributor/SakshamDiscountRepository';
import { OrderEntryDiscountValidateUseCase } from '../../../../domain/useCases/SakshamCCDistributor/OrderEntryDiscountValidateUseCase';
import { OrderEntryDiscountDetailUseCase } from '../../../../domain/useCases/SakshamCCDistributor/OrderEntryDiscountDetailUseCase';
import { OrderEntryDiscountInsertUpdateUseCase } from '../../../../domain/useCases/SakshamCCDistributor/OrderEntryDiscountInsertUpdateUseCase';
import { useFocusEffect } from '@react-navigation/native';
import {
  IGetOrderEntryDiscountDetailParams,
  IGetOrderEntryDiscountValidateParams,
} from '../../../../domain/repositories/ISakshamDiscountRepository';
import { AuthRepository } from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import { GetUserDetailsUseCase } from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import { OrderEntryDiscountDetailItem } from '../../../../domain/entities/SakshamCCDistributor/OrderEntryDiscountList.entities';
import { OrderEntryDiscountDetailRetailerItem } from '../../../../domain/entities/SakshamCCDistributor/OrderEntryDiscountRetailerList.entities';
import { OrderEntryDiscountValidateResponse } from '../../../../domain/entities/SakshamCCDistributor/OrderEntryDiscountValidateResponse.entities';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '../../../store';
import { setFilter } from '../../../store/reducers/filterSlice';
import {
  showAlertWithCallbacks,
  hideAlert,
} from '../../../store/reducers/alertSlice';
import { CommonToastModel } from '../../../utils/ToastMessageModel';
import SakshamDiscountRetailerList from './SakshamDiscountRetailerList';
import CommonDiscountScreenUI from '../Components/Discount/CommonDiscountScreenUI';
import { COMMON_APP_ROUTE_NAME } from '../../../routes/CommonAppRoutes';
import CommonDiscountShimmer from '../Components/Discount/CommonDiscountShimmer';
import CustomSubmitModal from '../../../components/CustomSubmitModal';

const DISCOUNT_STEP = 0.25;

const SakshamDiscount = ({ navigation }: { navigation: any }) => {
  const [discountList, setDiscountList] = useState<
    OrderEntryDiscountDetailItem[]
  >([]);
  const [retailerList, setRetailerList] = useState<
    OrderEntryDiscountDetailRetailerItem[]
  >([]);
  const [isLoading, setIsLoading] = useState(true);
  const [genDiscount, setGenDiscount] = useState('0.00');
  const [genDiscType, setGenDiscType] = useState('');
  const [savedRtlrData, setSavedRtlrData] = useState<any[]>([]);
  const [discTypeMap, setDiscTypeMap] = useState<Record<string, string>>({});
  const dispatch = useDispatch<AppDispatch>();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const sakshamDiscountRepository = new SakshamDiscountRepository();
  const orderEntryDiscountValidateUseCase =
    new OrderEntryDiscountValidateUseCase(sakshamDiscountRepository);
  const orderEntryDiscountDetailUseCase = new OrderEntryDiscountDetailUseCase(
    sakshamDiscountRepository,
  );
  const orderEntryDiscountInsertUpdateUseCase =
    new OrderEntryDiscountInsertUpdateUseCase(sakshamDiscountRepository);
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const [showRetailerModal, setShowRetailerModal] = useState(false);
  const [retailerModalData, setRetailerModalData] = useState<any>(null);

  useFocusEffect(
    useCallback(() => {
      getOrderEntryDiscountDetail();
      return () => {
        setDiscountList([]);
        setRetailerList([]);
        setGenDiscount('0.00');
        setGenDiscType('');
        setSavedRtlrData([]);
        setIsLoading(false);
        dispatch(setFilter({ isOpen: false }));
      };
    }, []),
  );

  const getOrderEntryDiscountValidate = async () => {
    setIsLoading(true);
    try {
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) {
        setIsLoading(false);
        return;
      }
      const params: IGetOrderEntryDiscountValidateParams = {
        dist_code: userDetails.default_dlr_code,
      };
      const validateResponse: OrderEntryDiscountValidateResponse =
        await orderEntryDiscountValidateUseCase.execute(params);

      if (validateResponse.ValidateData[0]?.InvoiceConfigCount > 0) {
        // All good, continue
      } else {
        dispatch(
          showAlertWithCallbacks({
            isVisible: true,
            headerText: 'Sorry!',
            subHeaderText: 'Invoice Configuration not available..',
            confirmActionButtonText: 'OK',
            allowSkip: false,
            iconName: 'alert',
            onConfirm: () =>
              navigation.navigate('DrawerStack', {
                screen: COMMON_APP_ROUTE_NAME.HomeScreen,
              }),
          }) as any,
        );
      }
    } catch (error: any) {
      console.log('error ==>', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getOrderEntryDiscountDetail = async () => {
    setIsLoading(true);
    try {
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) {
        setIsLoading(false);
        return;
      }
      const params: IGetOrderEntryDiscountDetailParams = {
        dist_code: userDetails.default_dlr_code,
      };
      const detailResponse = await orderEntryDiscountDetailUseCase.execute(
        params,
      );
      console.log('detailResponse ==>', detailResponse.DiscountList);
      if (detailResponse.DiscountList.length > 0) {
        // Map to OrderEntryDiscountDetailItem instances
        const updatedList = detailResponse.DiscountList.map(
          (item: any) =>
            new OrderEntryDiscountDetailItem({
              d_dist_code: item.DistCode ?? item.d_dist_code ?? '',
              d_rtlr_code: item.RetailerCode ?? item.d_rtlr_code ?? '',
              d_brand_id: item.BrandId ?? item.d_brand_id ?? '',
              d_pergerntage:
                typeof item.Pergerntage === 'string'
                  ? parseFloat(item.Pergerntage)
                  : item.Pergerntage ?? item.d_pergerntage ?? 0,
              d_type_amt_percentage:
                item.TypeAmtPercentage ?? item.d_type_amt_percentage ?? '',
              oeb_desc: item.OebDesc ?? item.oeb_desc ?? '',
              dlr_dealer_name: item.DealerName ?? item.dlr_dealer_name ?? '',
            }),
        );
        setDiscountList(updatedList);
        setRetailerList(detailResponse.RetailerList);
      } else {
        setDiscountList([]);
        setRetailerList([]);
      }
      await getOrderEntryDiscountValidate();
    } catch (error: any) {
      console.log('error ==>', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Handles changing the general discount type
  const handleGenDiscTypeChange = (type: any) => {
    setGenDiscType(type);
    setDiscountList(prev =>
      prev.map(item =>
        item.RetailerCode === '000000'
          ? new OrderEntryDiscountDetailItem({
            d_dist_code: item.DistCode,
            d_rtlr_code: item.RetailerCode,
            d_brand_id: item.BrandId,
            d_pergerntage:
              typeof item.Pergerntage === 'string'
                ? parseFloat(item.Pergerntage)
                : item.Pergerntage,
            d_type_amt_percentage: type ?? '',
            oeb_desc: item.OebDesc,
            dlr_dealer_name: item.DealerName,
          })
          : item,
      ),
    );
  };

  // Handles increment/decrement of general discount
  const changeGenDiscount = (delta: any) => {
    setGenDiscount(prev => {
      let newVal = Math.max(0, parseFloat(prev) + delta);
      newVal = Math.round(newVal * 100) / 100; // Fix floating point precision
      setDiscountList(list =>
        list.map(item =>
          item.RetailerCode === '000000'
            ? new OrderEntryDiscountDetailItem({
              d_dist_code: item.DistCode,
              d_rtlr_code: item.RetailerCode,
              d_brand_id: item.BrandId,
              d_pergerntage: newVal,
              d_type_amt_percentage: item.TypeAmtPercentage ?? '',
              oeb_desc: item.OebDesc,
              dlr_dealer_name: item.DealerName,
            })
            : item,
        ),
      );
      return newVal.toFixed(2);
    });
  };

  // Handles changing the discount type for a specific item
  const handleItemDiscTypeChange = (brandId: any, type: any) => {
    setDiscountList(prev =>
      prev.map(item =>
        item.BrandId === brandId && item.RetailerCode === '000000'
          ? new OrderEntryDiscountDetailItem({
            d_dist_code: item.DistCode,
            d_rtlr_code: item.RetailerCode,
            d_brand_id: item.BrandId,
            d_pergerntage:
              typeof item.Pergerntage === 'string'
                ? parseFloat(item.Pergerntage)
                : item.Pergerntage,
            d_type_amt_percentage: type ?? '',
            oeb_desc: item.OebDesc,
            dlr_dealer_name: item.DealerName,
          })
          : item,
      ),
    );
  };

  // Handles increment/decrement of discount for a specific item
  const changeDiscount = (item: any, delta: any) => {
    setDiscountList(prev =>
      prev.map(it => {
        if (
          it.BrandId === item.BrandId &&
          it.RetailerCode === item.RetailerCode
        ) {
          let newVal = Math.max(0, parseFloat(String(it.Pergerntage)) + delta);
          newVal = Math.round(newVal * 100) / 100; // Fix floating point precision
          return new OrderEntryDiscountDetailItem({
            d_dist_code: it.DistCode,
            d_rtlr_code: it.RetailerCode,
            d_brand_id: it.BrandId,
            d_pergerntage: newVal,
            d_type_amt_percentage: it.TypeAmtPercentage ?? '',
            oeb_desc: it.OebDesc,
            dlr_dealer_name: it.DealerName,
          });
        }
        return it;
      }),
    );
  };

  const submitDiscountAPI = async (submit_rtlr_data: any[]) => {
    try {
      setIsSubmitting(true);
      const res = await orderEntryDiscountInsertUpdateUseCase.execute({
        jsonstr: JSON.stringify(submit_rtlr_data),
      });
      if (res.ValidUserYN === 'Y') {
        if (res.NoOfRecord > 0) {
          CommonToastModel(
            'success',
            res.Msg || 'Discount submitted successfully!',
          );
          navigation.goBack();
          setIsSubmitting(false);
        } else {
          setIsSubmitting(false);
          CommonToastModel('error', res.Msg || 'Discount submission failed');
        }
      } else {
        setIsSubmitting(false);
        CommonToastModel('error', res.Msg || 'Invalid user');
      }
      dispatch(hideAlert());
    } catch (err: any) {
      setIsSubmitting(false);
      console.log(err);
      CommonToastModel('error', err?.message || 'An error occurred');
    } finally {
      dispatch(hideAlert());
      setIsSubmitting(false);
    }
  };

  const submitDiscount = async () => {
    let submit_rtlr_data: any[] = [];
    let tempSaveArr = JSON.parse(JSON.stringify(savedRtlrData));
    let tempSaveIndex: any[] = [];

    if (parseFloat(genDiscount) > 0) {
      if (!genDiscType) {
        CommonToastModel('error', 'Discount Type selection is mandatory.');
        return;
      }
    }

    if (savedRtlrData.length > 0) {
      savedRtlrData.forEach((item: any) => {
        item.checked = false;
      });
    }

    // Get userId from userDetails
    const userDetails = await getUserDetailsUseCase.execute();
    const dist_code = userDetails?.default_dlr_code || '';

    discountList.forEach((item: any) => {
      submit_rtlr_data.push({
        d_dist_code: dist_code,
        d_rtlr_code: item.RetailerCode,
        d_brand_id: item.BrandId,
        d_pergerntage: Number(item.Pergerntage),
        d_type_amt_percentage: item.TypeAmtPercentage ?? item.disc_type,
      });
    });

    if (tempSaveArr.length > 0) {
      for (let i = 0; i < tempSaveArr.length; i++) {
        submit_rtlr_data.forEach((item: any) => {
          if (
            tempSaveArr[i].d_brand_id === item.d_brand_id &&
            tempSaveArr[i].d_rtlr_code === item.d_rtlr_code
          ) {
            item.d_type_amt_percentage = tempSaveArr[i].d_type_amt_percentage;
            item.d_pergerntage = tempSaveArr[i].d_pergerntage;
            tempSaveArr[i].checked = true;
          }
        });
      }
    }

    tempSaveIndex = tempSaveArr.filter((item: any) => !item.checked);

    if (tempSaveIndex.length > 0) {
      for (let i = 0; i < tempSaveIndex.length; i++) {
        submit_rtlr_data.push({
          d_dist_code: dist_code,
          d_rtlr_code: tempSaveIndex[i].d_rtlr_code,
          d_brand_id: tempSaveIndex[i].d_brand_id,
          d_pergerntage: Number(tempSaveIndex[i].d_pergerntage),
          d_type_amt_percentage: tempSaveIndex[i].d_type_amt_percentage,
        });
      }
    }

    dispatch(
      showAlertWithCallbacks({
        isVisible: true,
        headerText: 'DISCOUNT',
        subHeaderText: 'Are you sure you want to submit?',
        confirmActionButtonText: 'YES',
        skipButtonText: 'NO',
        allowSkip: true,
        iconName: 'alert',
        onConfirm: () => {
          submitDiscountAPI(submit_rtlr_data);
        },
        onSkip: () => {
          dispatch(hideAlert());
        },
      }) as any,
    );
  };

  const getRtlrsDiscount = async (prod_data: any) => {
    setRetailerModalData({
      prod_data,
      allItemsList: JSON.parse(JSON.stringify(discountList)),
      allRtlrList: JSON.parse(JSON.stringify(retailerList)),
      savedRtlrData: JSON.parse(JSON.stringify(savedRtlrData)),
    });
    setShowRetailerModal(true);
  };

  return (
    <>
      <CommonDiscountScreenUI
        navigation={navigation}
        discountList={discountList}
        retailerList={retailerList}
        isLoading={isLoading}
        genDiscount={genDiscount}
        genDiscType={genDiscType}
        savedRtlrData={savedRtlrData}
        discTypeMap={discTypeMap}
        discountStep={DISCOUNT_STEP}
        shimmerComponent={<CommonDiscountShimmer />}
        retailerModalComponent={SakshamDiscountRetailerList}
        showRetailerModal={showRetailerModal}
        retailerModalData={retailerModalData}
        onGenDiscTypeChange={handleGenDiscTypeChange}
        onGenDiscountChange={changeGenDiscount}
        onItemDiscTypeChange={handleItemDiscTypeChange}
        onItemDiscountChange={changeDiscount}
        onSubmit={submitDiscount}
        onOpenRetailerModal={getRtlrsDiscount}
        onCloseRetailerModal={() => setShowRetailerModal(false)}
        onSaveRetailerModal={({ prod_data, allRtlrList, savedRtlrData }) => {
          setRetailerList(JSON.parse(JSON.stringify(allRtlrList)));
          setSavedRtlrData(JSON.parse(JSON.stringify(savedRtlrData)));
          setShowRetailerModal(false);
        }}
        fieldMapping={{
          retailerIdField: 'RetailerCode',
          generalFilterValue: '000000',
        }}
      />
      <CustomSubmitModal
        visible={isSubmitting}
        onRequestClose={() => setIsSubmitting(false)}
        title="Discount"
        subtitle="Please wait while we process your discount submission request"
      />
    </>
  );
};

export default SakshamDiscount;
