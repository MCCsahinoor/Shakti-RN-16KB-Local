import React, {useCallback, useState} from 'react';
import {CCDistDiscountRepository} from '../../../../infrastructure/repositories/SakshamCCDistributor/CCDistDiscountRepository';
import {DiscountGetDetailsUseCase} from '../../../../domain/useCases/SakshamCCDistributor/DiscountGetDetailsUseCase';
import {DiscountSubmitUseCase} from '../../../../domain/useCases/SakshamCCDistributor/DiscountSubmitUseCase';
import {GetUserDetailsUseCase} from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import {AuthRepository} from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import {useFocusEffect} from '@react-navigation/native';
import {IGetCCDistDiscountDetailsParams} from '../../../../domain/repositories/ICCDistDiscountRepository';
import {CCDistDiscountDetailItem} from '../../../../domain/entities/SakshamCCDistributor/CCDistDiscountList.entities';
import {CCDistDiscountDetailRetailerItem} from '../../../../domain/entities/SakshamCCDistributor/CCDistDiscountRetailerList.entities';
import {useDispatch} from 'react-redux';
import {AppDispatch} from '../../../store';
import {setFilter} from '../../../store/reducers/filterSlice';
import {
  showAlertWithCallbacks,
  hideAlert,
} from '../../../store/reducers/alertSlice';
import {CommonToastModel} from '../../../utils/ToastMessageModel';
import CCDistDiscountRetailerList from './CCDistDiscountRetailerList';
import CommonDiscountShimmer from '../Components/Discount/CommonDiscountShimmer';
import CommonDiscountScreenUI from '../Components/Discount/CommonDiscountScreenUI';
import CustomSubmitModal from '../../../components/CustomSubmitModal';

const DISCOUNT_STEP = 0.5;

const CCDistDiscount = ({navigation}: {navigation: any}) => {
  const [discountList, setDiscountList] = useState<CCDistDiscountDetailItem[]>(
    [],
  );
  const [retailerList, setRetailerList] = useState<
    CCDistDiscountDetailRetailerItem[]
  >([]);
  const [isLoading, setIsLoading] = useState(true);
  const [genDiscount, setGenDiscount] = useState('0.0');
  const [genDiscType, setGenDiscType] = useState('');
  const [savedRtlrData, setSavedRtlrData] = useState<any[]>([]);
  const [discTypeMap, setDiscTypeMap] = useState<Record<string, string>>({});
  const dispatch = useDispatch<AppDispatch>();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const ccdistDiscountRepository = new CCDistDiscountRepository();
  const discountGetDetailsUseCase = new DiscountGetDetailsUseCase(
    ccdistDiscountRepository,
  );
  const discountSubmitUseCase = new DiscountSubmitUseCase(
    ccdistDiscountRepository,
  );
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);

  const [showRetailerModal, setShowRetailerModal] = useState(false);
  const [retailerModalData, setRetailerModalData] = useState<any>(null);

  useFocusEffect(
    useCallback(() => {
      getDiscountDetails();
      return () => {
        setDiscountList([]);
        setRetailerList([]);
        setGenDiscount('0.0');
        setGenDiscType('');
        setSavedRtlrData([]);
        setDiscTypeMap({});
        setIsLoading(false);
        dispatch(setFilter({isOpen: false}));
      };
    }, []),
  );

  const getDiscountDetails = async () => {
    setIsLoading(true);
    try {
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) {
        setIsLoading(false);
        return;
      }
      const params: IGetCCDistDiscountDetailsParams = {
        DealerCode: userDetails.default_dlr_code,
      };
      const response = await discountGetDetailsUseCase.execute(params);
      console.log('discountDetails:', response);

      if (response.DiscountList.length > 0) {
        // Map to CCDistDiscountDetailItem instances and set disc_type
        const updatedList = response.DiscountList.map(
          (item: any) =>
            new CCDistDiscountDetailItem({
              d_dist_code: item.DistCode ?? item.d_dist_code ?? '',
              d_sd_id: item.SdId ?? item.d_sd_id ?? '',
              d_brand_id: item.BrandId ?? item.d_brand_id ?? '',
              d_pergerntage: item.Pergerntage ?? item.d_pergerntage ?? '0.00',
              d_type_amt_percentage:
                item.TypeAmtPercentage ?? item.d_type_amt_percentage ?? '',
              oeb_desc: item.OebDesc ?? item.oeb_desc ?? '',
              dlr_dealer_name: item.DealerName ?? item.dlr_dealer_name ?? '',
              listCCDistDiscountModel: item.ListCCDistDiscountModel ?? null,
              listCCDistDistinctDiscountModel:
                item.ListCCDistDistinctDiscountModel ?? null,
            }),
        );

        // Set disc_type for all items (using a temporary property)
        updatedList.forEach((item: any) => {
          (item as any).disc_type = item.TypeAmtPercentage || '';
        });

        setDiscountList(updatedList);
        setRetailerList(response.RetailerList);
      } else {
        setDiscountList([]);
        setRetailerList([]);
      }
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
        item.SdId === '0'
          ? new CCDistDiscountDetailItem({
              d_dist_code: item.DistCode,
              d_sd_id: item.SdId,
              d_brand_id: item.BrandId,
              d_pergerntage: item.Pergerntage,
              d_type_amt_percentage: type ?? '',
              oeb_desc: item.OebDesc,
              dlr_dealer_name: item.DealerName,
              listCCDistDiscountModel: item.ListCCDistDiscountModel,
              listCCDistDistinctDiscountModel:
                item.ListCCDistDistinctDiscountModel,
            })
          : item,
      ),
    );
  };

  // Handles increment/decrement of general discount
  const changeGenDiscount = (delta: any) => {
    setGenDiscount(prev => {
      let newVal = Math.max(0, parseFloat(prev) + delta);
      setDiscountList(list =>
        list.map(item =>
          item.SdId === '0'
            ? new CCDistDiscountDetailItem({
                d_dist_code: item.DistCode,
                d_sd_id: item.SdId,
                d_brand_id: item.BrandId,
                d_pergerntage: newVal.toFixed(1),
                d_type_amt_percentage: item.TypeAmtPercentage ?? '',
                oeb_desc: item.OebDesc,
                dlr_dealer_name: item.DealerName,
                listCCDistDiscountModel: item.ListCCDistDiscountModel,
                listCCDistDistinctDiscountModel:
                  item.ListCCDistDistinctDiscountModel,
              })
            : item,
        ),
      );
      return newVal.toFixed(1);
    });
  };

  // Handles changing the discount type for a specific item
  const handleItemDiscTypeChange = (brandId: any, type: any) => {
    setDiscountList(prev =>
      prev.map(item =>
        item.BrandId === brandId && item.SdId === '0'
          ? new CCDistDiscountDetailItem({
              d_dist_code: item.DistCode,
              d_sd_id: item.SdId,
              d_brand_id: item.BrandId,
              d_pergerntage: item.Pergerntage,
              d_type_amt_percentage: type ?? '',
              oeb_desc: item.OebDesc,
              dlr_dealer_name: item.DealerName,
              listCCDistDiscountModel: item.ListCCDistDiscountModel,
              listCCDistDistinctDiscountModel:
                item.ListCCDistDistinctDiscountModel,
            })
          : item,
      ),
    );
    setDiscTypeMap(prev => ({
      ...prev,
      [brandId + '0']: type,
    }));
  };

  // Handles increment/decrement of discount for a specific item
  const changeDiscount = (item: any, delta: any) => {
    setDiscountList(prev =>
      prev.map(it =>
        it.BrandId === item.BrandId && it.SdId === item.SdId
          ? new CCDistDiscountDetailItem({
              d_dist_code: it.DistCode,
              d_sd_id: it.SdId,
              d_brand_id: it.BrandId,
              d_pergerntage: Math.max(
                0,
                parseFloat(String(it.Pergerntage)) + delta,
              ).toFixed(1),
              d_type_amt_percentage: it.TypeAmtPercentage ?? '',
              oeb_desc: it.OebDesc,
              dlr_dealer_name: it.DealerName,
              listCCDistDiscountModel: it.ListCCDistDiscountModel,
              listCCDistDistinctDiscountModel:
                it.ListCCDistDistinctDiscountModel,
            })
          : it,
      ),
    );
  };

  const submitDiscountAPI = async (submit_rtlr_data: any[]) => {
    console.log('submit_rtlr_data ==>', submit_rtlr_data);
    setIsSubmitting(true);
    try {
      const res = await discountSubmitUseCase.execute({
        DiscountJson: JSON.stringify(submit_rtlr_data),
      });
      if (res.ValidUserYN === 'Y') {
        if (res.NoOfRecord > 0) {
          CommonToastModel(
            'success',
            res.Msg || 'Discount submitted successfully!',
            3000,
          );
          navigation.goBack();
        } else {
          CommonToastModel(
            'error',
            res.Msg || 'Discount submission failed',
            3000,
          );
        }
      } else {
        CommonToastModel('error', res.Msg || 'Invalid user', 3000);
      }
      setIsSubmitting(false);
      dispatch(hideAlert());
    } catch (err: any) {
      console.log(err);
      setIsSubmitting(false);
      dispatch(hideAlert());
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
        CommonToastModel(
          'error',
          'Discount Type selection is mandatory.',
          3000,
        );
        return;
      }
    }

    if (savedRtlrData.length > 0) {
      savedRtlrData.forEach((item: any) => {
        item.checked = false;
      });
    }

    const userDetails = await getUserDetailsUseCase.execute();
    discountList.forEach((item: any) => {
      submit_rtlr_data.push({
        d_dist_code: userDetails?.default_dlr_code,
        d_rtlr_code: item.SdId,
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
          d_dist_code: userDetails?.default_dlr_code,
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
          dispatch(hideAlert());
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
        retailerModalComponent={CCDistDiscountRetailerList}
        showRetailerModal={showRetailerModal}
        retailerModalData={retailerModalData}
        // Handlers
        onGenDiscTypeChange={handleGenDiscTypeChange}
        onGenDiscountChange={changeGenDiscount}
        onItemDiscTypeChange={handleItemDiscTypeChange}
        onItemDiscountChange={changeDiscount}
        onSubmit={submitDiscount}
        onOpenRetailerModal={getRtlrsDiscount}
        onCloseRetailerModal={() => setShowRetailerModal(false)}
        onSaveRetailerModal={({prod_data, allRtlrList, savedRtlrData}) => {
          setRetailerList(JSON.parse(JSON.stringify(allRtlrList)));
          setSavedRtlrData(JSON.parse(JSON.stringify(savedRtlrData)));
          setShowRetailerModal(false);
        }}
        // Field mapping for CCDistDiscount
        fieldMapping={{
          retailerIdField: 'SdId',
          generalFilterValue: '0',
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

export default CCDistDiscount;
