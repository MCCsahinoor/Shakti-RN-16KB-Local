import React, {useCallback, useState} from 'react';
import {StyleSheet, Text, View, ScrollView} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import CustomInnerPageHeader from '../../../components/Header/CustomInnerPageHeader';
import {Colors, Fonts} from '../../../theme/theme';
import {useForm, Controller, SubmitHandler} from 'react-hook-form';
import {yupResolver} from '@hookform/resolvers/yup';
import CustomInputField from '../../../components/AllInputs/CustomInputField';
import CustomDropdown from '../../../components/AllInputs/CustomDropdown';
import CustomButton from '../../../components/AllInputs/CustomButtons';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import {BillingInfoRepository} from '../../../../infrastructure/repositories/SakshamCCDistributor/BillingInfoRepository';
import {OrderEntryBillingDetailUseCase} from '../../../../domain/useCases/SakshamCCDistributor/OrderEntryBillingDetailUseCase';
import {GetStateUseCase} from '../../../../domain/useCases/SakshamCCDistributor/GetStateUseCase';
import {OrderEntryBillingInfoInsertUpdateUseCase} from '../../../../domain/useCases/SakshamCCDistributor/OrderEntryBillingInfoInsertUpdateUseCase';
import {useFocusEffect} from '@react-navigation/native';
import {StateItem} from '../../../../domain/entities/SakshamCCDistributor/StateResponse.entities';
import {BillingInfoDetailItem} from '../../../../domain/entities/SakshamCCDistributor/BillingInfoDetailResponse.entities';
import {useDispatch} from 'react-redux';
import {
  showAlertWithCallbacks,
  hideAlert,
} from '../../../store/reducers/alertSlice';
import {AppDispatch} from '../../../store';
import {CommonToastModel} from '../../../utils/ToastMessageModel';
import {BillingDetailsSchema} from '../../../../domain/schemas/BillingInfo/BillingDetails.schema';
import {IBillingDetailsFormData} from '../../../../domain/repositories/IBillingInfoRepository';
import {InitialBillingDetailsFormData} from '../../../../domain/repositories/IBillingInfoRepository';
import CustomPageHeader from '../../../components/Header/CustomPageHeader';
import CustomSubmitModal from '../../../components/CustomSubmitModal';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

const BillingDetails = ({navigation, route}: any) => {
  const {retailer_data} = route.params || {};
  const [isLoading, setIsLoading] = useState(false);
  const [isStateLoading, setIsStateLoading] = useState(false);
  const [stateList, setStateList] = useState<StateItem[]>([]);
  const [billingInfoDetail, setBillingInfoDetail] =
    useState<BillingInfoDetailItem | null>(null);
  const [gstinRegistered, setGstinRegistered] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const {
    control,
    handleSubmit,
    formState: {errors},
    setValue,
    clearErrors,
  } = useForm<IBillingDetailsFormData>({
    resolver: yupResolver(BillingDetailsSchema),
    defaultValues: InitialBillingDetailsFormData,
  });

  const billingInfoRepository = new BillingInfoRepository();
  const billingInfoDetailUseCase = new OrderEntryBillingDetailUseCase(
    billingInfoRepository,
  );
  const getStateUseCase = new GetStateUseCase(billingInfoRepository);
  const orderEntryBillingInfoInsertUpdateUseCase =
    new OrderEntryBillingInfoInsertUpdateUseCase(billingInfoRepository);
  const dispatch = useDispatch<AppDispatch>();

  useFocusEffect(
    useCallback(() => {
      if (retailer_data && retailer_data.dealer_code) {
        getOrderEntryBillingInfoDetail(retailer_data.dealer_code);
      }
      getState();
    }, []),
  );

  const getOrderEntryBillingInfoDetail = async (dealer_code: string) => {
    try {
      setIsLoading(true);
      const response = await billingInfoDetailUseCase.execute({
        rtlr_code: dealer_code,
      });
      if (response.BillingInfoDetail && response.BillingInfoDetail.length > 0) {
        const billingDetail = response.BillingInfoDetail[0];
        setBillingInfoDetail(billingDetail);
        populateFormWithExistingData(billingDetail);
      } else {
        setBillingInfoDetail(null);
      }
    } catch (error) {
      console.log('Error in getOrderEntryBillingInfoDetail:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const populateFormWithExistingData = (
    billingDetail: BillingInfoDetailItem,
  ) => {
    setValue(
      'name',
      billingDetail.BiName.trim() || billingDetail.DlrDealerName.trim() || '',
    );
    setValue('address', billingDetail.BiAddress.trim() || '');
    setValue('city', billingDetail.BiCity.trim() || '');
    setValue('pin', billingDetail.BiPin.trim() || '');
    setValue('tel', billingDetail.BiTel.trim() || '');
    setValue('email', billingDetail.BiEmail.trim() || '');
    setValue('state', billingDetail.BiState.trim() || '');
    setValue('gstin_yn', billingDetail.BiGstinYN.trim() || '');
    setValue('gstin', billingDetail.BiGstin.trim() || '');
    setGstinRegistered(billingDetail.BiGstinYN.trim() === 'Y');
  };

  const getState = async () => {
    try {
      setIsStateLoading(true);
      const response = await getStateUseCase.execute();
      if (response.StateList) {
        setStateList(response.StateList);
      } else {
        setStateList([]);
      }
    } catch (error) {
      console.log('Error in getState:', error);
    } finally {
      setIsStateLoading(false);
    }
  };

  const handleUpdateBillingDetails = async (data: IBillingDetailsFormData) => {
    setIsSubmitting(true);
    try {
      const submitObject = {
        rtlr_code: retailer_data?.dealer_code || '',
        name: data.name,
        address: data.address,
        city: data.city,
        pin: data.pin,
        tel: data.tel,
        email: data.email,
        state: data.state,
        gstin_yn: data.gstin_yn,
        gstin: data.gstin_yn === 'Y' ? data.gstin : '',
      };

      // console.log('SubmitObject:', submitObject);
      const response = await orderEntryBillingInfoInsertUpdateUseCase.execute({
        jsonstr: JSON.stringify(submitObject),
      });

      if (response.ValidUserYN === 'Y') {
        if (response.NoOfRecord > 0) {
          CommonToastModel(
            'success',
            response.Msg || 'Billing details updated successfully',
            3000,
          );
          navigation.goBack();
        } else {
          CommonToastModel(
            'error',
            response.Msg || 'Failed to update billing details',
            2000,
          );
        }
        setIsSubmitting(false);
      } else {
        CommonToastModel('error', response.Msg || 'Invalid user', 2000);
        setIsSubmitting(false);
      }
      dispatch(hideAlert());
    } catch (error) {
      console.log('Error: ', error);
      dispatch(hideAlert());
    } finally {
      setIsSubmitting(false);
      dispatch(hideAlert());
    }
  };

  const onSubmit: SubmitHandler<IBillingDetailsFormData> = data => {
    dispatch(
      showAlertWithCallbacks({
        isVisible: true,
        headerText: 'BILLING INFO',
        subHeaderText: 'Are you sure you want to submit?',
        confirmActionButtonText: 'YES',
        skipButtonText: 'NO',
        allowSkip: true,
        iconName: 'alert',
        onConfirm: () => {
          handleUpdateBillingDetails(data);
        },
        onSkip: () => {
          dispatch(hideAlert());
        },
      }) as any,
    );
  };

  return (
    <View style={{flex: 1}}>
      {retailer_data && retailer_data.dealer_code ? (
        <CustomInnerPageHeader
          navigation={navigation}
          headerTitle={'Billing Details'}
          borderRadius={10}
        />
      ) : (
        <CustomPageHeader
          navigation={navigation}
          headerTitle={'Billing Details'}
          borderRadius={10}
        />
      )}

      {isLoading ? (
        <View style={styles.loadingContainer}>
          <CustomShimmerEffect
            count={9}
            height={60}
            width="80%"
            borderRadius={10}
          />
        </View>
      ) : (
        <>
          {billingInfoDetail && (
            <View style={styles.dealerInfoContainer}>
              <LinearGradient
                style={styles.dealerInfoCard}
                colors={[
                  Colors.primary_shades_bg_3,
                  Colors.primary_shades_bg_5,
                ]}>
                <Text style={styles.dealerInfoText}>
                  {billingInfoDetail.DlrDealerName} (
                  {billingInfoDetail.BiRtlrCode})
                </Text>
              </LinearGradient>
            </View>
          )}
          <KeyboardAwareScrollView
            style={{flex: 1}}
            enableOnAndroid
            extraScrollHeight={0}
            resetScrollToCoords={{x: 0, y: 0}}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{flexGrow: 1}}>
            <View style={{flex: 1}}>
              <ScrollView
                style={styles.scrollView}
                contentContainerStyle={{padding: 12, paddingBottom: 12}}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled">
                <View style={styles.formElement}>
                  <Controller
                    control={control}
                    name="name"
                    render={({field: {onChange, value}}) => (
                      <CustomInputField
                        label="Name"
                        requiredStar={true}
                        value={value.trim()}
                        onChangeText={onChange}
                        error={errors.name?.message}
                        isFloatingLabel={false}
                      />
                    )}
                  />
                </View>

                <View style={styles.formElement}>
                  <Controller
                    control={control}
                    name="address"
                    render={({field: {onChange, value}}) => (
                      <CustomInputField
                        label="Address"
                        requiredStar={true}
                        value={value.trim()}
                        onChangeText={onChange}
                        error={errors.address?.message}
                        isFloatingLabel={false}
                        multiline={true}
                      />
                    )}
                  />
                </View>

                <View style={styles.formElement}>
                  <Controller
                    control={control}
                    name="city"
                    render={({field: {onChange, value}}) => (
                      <CustomInputField
                        label="Town"
                        requiredStar={true}
                        value={value.trim()}
                        onChangeText={onChange}
                        error={errors.city?.message}
                        isFloatingLabel={false}
                      />
                    )}
                  />
                </View>

                <View style={styles.formElement}>
                  <Controller
                    control={control}
                    name="pin"
                    render={({field: {onChange, value}}) => (
                      <CustomInputField
                        label="Pincode"
                        requiredStar={true}
                        value={value.trim()}
                        onChangeText={onChange}
                        keyboardType="numeric"
                        maxLength={6}
                        error={errors.pin?.message}
                        isFloatingLabel={false}
                      />
                    )}
                  />
                </View>

                <View style={styles.formElement}>
                  <Controller
                    control={control}
                    name="tel"
                    render={({field: {onChange, value}}) => (
                      <CustomInputField
                        label="Phone No"
                        requiredStar={true}
                        value={value.trim()}
                        onChangeText={onChange}
                        keyboardType="phone-pad"
                        maxLength={10}
                        error={errors.tel?.message}
                        isFloatingLabel={false}
                      />
                    )}
                  />
                </View>

                <View style={styles.formElement}>
                  <Controller
                    control={control}
                    name="email"
                    render={({field: {onChange, value}}) => (
                      <CustomInputField
                        label="Email"
                        requiredStar={true}
                        value={value?.trim() || ''}
                        onChangeText={onChange}
                        keyboardType="email-address"
                        error={errors.email?.message}
                        isFloatingLabel={false}
                      />
                    )}
                  />
                </View>

                <View style={styles.formElement}>
                  <Controller
                    control={control}
                    name="state"
                    render={({field: {onChange, value}}) => (
                      <CustomDropdown
                        dataList={stateList}
                        label="State"
                        setSelectedValue={(val: any) => {
                          onChange(val?.StateCode || '');
                        }}
                        selectedValue={
                          stateList.find(state => state.StateCode === value) ||
                          null
                        }
                        requiredStar={true}
                        lovValue="StateName"
                        error={errors.state?.message}
                        showLoaderContent={isStateLoading}
                        readOnly={isStateLoading}
                      />
                    )}
                  />
                </View>

                <View style={styles.formElement}>
                  <Controller
                    control={control}
                    name="gstin_yn"
                    render={({field: {onChange, value}}) => (
                      <CustomDropdown
                        dataList={[
                          {value: 'Y', label: 'YES'},
                          {value: 'N', label: 'NO'},
                        ]}
                        label="GST Registered"
                        setSelectedValue={(val: any) => {
                          onChange(val?.value || '');
                          setGstinRegistered(val?.value === 'Y');
                          if (val?.value !== 'Y') {
                            setValue('gstin', '');
                            clearErrors('gstin');
                          }
                        }}
                        selectedValue={{
                          value,
                          label:
                            value === 'Y' ? 'YES' : value === 'N' ? 'NO' : '',
                        }}
                        requiredStar={true}
                        lovValue="label"
                        error={errors.gstin_yn?.message}
                      />
                    )}
                  />
                </View>

                {gstinRegistered && (
                  <View style={styles.formElement}>
                    <Controller
                      control={control}
                      name="gstin"
                      render={({field: {onChange, value}}) => (
                        <CustomInputField
                          label="GSTIN"
                          requiredStar={true}
                          value={value?.trim() || ''}
                          onChangeText={onChange}
                          maxLength={15}
                          error={errors.gstin?.message}
                          isFloatingLabel={false}
                        />
                      )}
                    />
                  </View>
                )}
              </ScrollView>
            </View>
          </KeyboardAwareScrollView>
          <CustomButton
            title="SUBMIT"
            onPress={handleSubmit(onSubmit as any)}
            isAPICall={false}
            disabled={isSubmitting}
            radius={0}
            fontSize={16}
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
          <CustomSubmitModal
            visible={isSubmitting}
            onRequestClose={() => setIsSubmitting(false)}
            title="Billing Details"
            subtitle="Please wait while we process your billing details submission request"
          />
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  dealerInfoContainer: {
    marginHorizontal: 12,
    marginTop: 10,
  },
  dealerInfoCard: {
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.color_gray,
  },
  dealerInfoText: {
    padding: 12,
    fontFamily: Fonts.PoppinsMedium,
    fontSize: 14,
    fontWeight: '500',
    color: Colors.full_white,
  },
  scrollView: {
    flex: 1,
  },
  formElement: {
    marginBottom: 12,
  },
  loadingContainer: {
    marginTop: 10,
    marginHorizontal: 12,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: Colors.textColor,
  },
});

export default BillingDetails;
