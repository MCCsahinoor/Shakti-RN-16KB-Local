import {View, StyleSheet, ScrollView} from 'react-native';
import CustomInnerPageHeader from '../../../components/Header/CustomInnerPageHeader';
import {Colors} from '../../../theme/theme';
import React, {useCallback, useEffect, useState} from 'react';
import {CCDistMappingListItem} from '../../../../domain/entities/SakshamCCDistributor/CCDistMappingListResponse.entities';
import {CCDistMappingRepository} from '../../../../infrastructure/repositories/SakshamCCDistributor/CCDistMappingRepository';
import {MappingGetDepotUseCase} from '../../../../domain/useCases/SakshamCCDistributor/MappingGetDepotUseCase';
import {MappingGetDetailUseCase} from '../../../../domain/useCases/SakshamCCDistributor/MappingGetDetailUseCase';
import {MappingInsertUpdateUseCase} from '../../../../domain/useCases/SakshamCCDistributor/MappingInsertUpdateUseCase';
import {useFocusEffect} from '@react-navigation/native';
import {GetUserDetailsUseCase} from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import {AuthRepository} from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import {
  ICCDistMappingEntryFormData,
  ICCDistMappingGetDepotParams,
  ICCDistMappingGetDetailParams,
  initialFormData,
} from '../../../../domain/repositories/ICCDistMappingRepository';
import {GetStateUseCase} from '../../../../domain/useCases/SakshamCCDistributor/GetStateUseCase';
import {BillingInfoRepository} from '../../../../infrastructure/repositories/SakshamCCDistributor/BillingInfoRepository';
import {StateItem} from '../../../../domain/entities/SakshamCCDistributor/StateResponse.entities';
import {useForm, Controller, SubmitHandler} from 'react-hook-form';
import {yupResolver} from '@hookform/resolvers/yup';
import CustomInputField from '../../../components/AllInputs/CustomInputField';
import CustomDropdown from '../../../components/AllInputs/CustomDropdown';
import CustomButton from '../../../components/AllInputs/CustomButtons';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import {
  showAlertWithCallbacks,
  hideAlert,
} from '../../../store/reducers/alertSlice';
import {useDispatch} from 'react-redux';
import {AppDispatch} from '../../../store';
import {CommonToastModel} from '../../../utils/ToastMessageModel';
import {CCDistDepotItem} from '../../../../domain/entities/SakshamCCDistributor/CCDistDepotListResponse.entities';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {CCDistMappingEntrySchema} from '../../../../domain/schemas/CCDistMapping/CCDistMappingEntry.schema';
import CustomSubmitModal from '../../../components/CustomSubmitModal';

interface CCDistMappingEntryProps {
  navigation: any;
  route: {
    params: {
      sd_id: string;
      item: CCDistMappingListItem | null;
    };
  };
}

const CCDistMappingEntry = ({navigation, route}: CCDistMappingEntryProps) => {
  const {sd_id, item} = route.params || {};
  const ccDistMappingRepository = new CCDistMappingRepository();
  const mappingGetDepotUseCase = new MappingGetDepotUseCase(
    ccDistMappingRepository,
  );
  const mappingGetDetailUseCase = new MappingGetDetailUseCase(
    ccDistMappingRepository,
  );
  const mappingInsertUpdateUseCase = new MappingInsertUpdateUseCase(
    ccDistMappingRepository,
  );
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const billingInfoRepository = new BillingInfoRepository();
  const getStateUseCase = new GetStateUseCase(billingInfoRepository);
  const dispatch = useDispatch<AppDispatch>();
  const [isLoading, setIsLoading] = useState(true);
  const [isStateLoading, setIsStateLoading] = useState(true);
  const [isDepotLoading, setIsDepotLoading] = useState(true);
  const [stateList, setStateList] = useState<StateItem[]>([]);
  const [depotList, setDepotList] = useState<CCDistDepotItem[]>([]);
  const [gstinRegistered, setGstinRegistered] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const {
    control,
    handleSubmit,
    formState: {errors},
    setValue,
    watch,
    clearErrors,
  } = useForm<ICCDistMappingEntryFormData>({
    resolver: yupResolver(
      CCDistMappingEntrySchema,
    ) as unknown as import('react-hook-form').Resolver<ICCDistMappingEntryFormData>,
    defaultValues: initialFormData,
  });

  const formValues = watch();

  useFocusEffect(
    useCallback(() => {
      getState();
      getMappingDepot();
      if (sd_id) {
        getMappingDetail();
      } else {
        setIsLoading(false);
      }
    }, [sd_id]),
  );

  const getMappingDepot = async () => {
    try {
      setIsDepotLoading(true);
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) {
        setDepotList([]);
        setIsDepotLoading(false);
        return;
      }
      const params: ICCDistMappingGetDepotParams = {
        DealerCode: userDetails.default_dlr_code,
      };
      const response = await mappingGetDepotUseCase.execute(params);
      console.log('DepotList==>', response.DepotList);
      setDepotList(response.DepotList || []);
      if (response.DepotList.length === 1) {
        setValue('depot', response.DepotList[0].OrgCode.toString());
      }
    } catch (error) {
      setDepotList([]);
      console.log('error', error);
    } finally {
      setIsDepotLoading(false);
    }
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

  const getMappingDetail = async () => {
    try {
      setIsLoading(true);
      const params: ICCDistMappingGetDetailParams = {
        Id: Number(sd_id),
      };
      const response = await mappingGetDetailUseCase.execute(params);
      if (response.MappingDetail.length > 0) {
        const detail = response.MappingDetail[0];
        setValue('depot', item?.sd_depot_code || '');
        setValue('name', detail.sd_name || '');
        setValue('address1', detail.sd_address1 || '');
        setValue('address2', detail.sd_address2 || '');
        setValue('pin', detail.sd_pin || '');
        setValue('contactPerson', detail.sd_contact_person || '');
        setValue('tel', detail.sd_contact_no || '');
        setValue('email', detail.sd_email || '');
        setValue('state', detail.sd_state || '');
        setValue('gstin_yn', detail.sd_gstin_yn || '');
        setValue('gstin', detail.sd_gstin || '');
        setValue('location', detail.sd_location || '');
        setValue('panNo', detail.sd_pan || '');
        setGstinRegistered(detail.sd_gstin_yn === 'Y');
      }
    } catch (error) {
      console.log('Error in getMappingDetail:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdateMapping = async (data: ICCDistMappingEntryFormData) => {
    setIsSubmitting(true);
    try {
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) {
        dispatch(hideAlert());
        return;
      }
      const submitObject = {
        Id: sd_id ? String(sd_id) : '0',
        DistCode: userDetails.default_dlr_code,
        Name: data.name,
        Address1: data.address1,
        Address2: data.address2,
        Pin: data.pin,
        ContactPerson: data.contactPerson,
        ContactNo: data.tel,
        Email: data.email,
        State: data.state,
        Gstin: data.gstin_yn === 'Y' ? data.gstin || '' : '',
        GstinYN: data.gstin_yn,
        Location: data.location,
        Pan: data.panNo,
        Depot: data.depot,
        BeatId: '0',
      };
      const response = await mappingInsertUpdateUseCase.execute(submitObject);
      if (response.ValidUserYN === 'Y') {
        if (response.NoOfRecord > 0) {
          CommonToastModel(
            'success',
            response?.Msg || 'Mapping entry updated successfully',
            3000,
          );
          navigation.goBack();
        } else {
          CommonToastModel(
            'error',
            response?.Msg || 'Failed to update mapping entry',
            2000,
          );
        }
      } else {
        CommonToastModel('error', response?.Msg || 'Invalid user', 2000);
      }
      setIsSubmitting(false);
      dispatch(hideAlert());
    } catch (error) {
      console.log('error', error);
      setIsSubmitting(false);
      dispatch(hideAlert());
    } finally {
      setIsSubmitting(false);
      dispatch(hideAlert());
    }
  };

  const onSubmit: SubmitHandler<ICCDistMappingEntryFormData> = data => {
    dispatch(
      showAlertWithCallbacks({
        isVisible: true,
        headerText: 'MAPPING ENTRY',
        subHeaderText: 'Are you sure you want to submit?',
        confirmActionButtonText: 'YES',
        skipButtonText: 'NO',
        allowSkip: true,
        iconName: 'alert',
        onConfirm: () => {
          handleUpdateMapping(data);
        },
        onSkip: () => {
          dispatch(hideAlert());
        },
      }) as any,
    );
  };

  useEffect(() => {
    setGstinRegistered(formValues.gstin_yn === 'Y');
    if (formValues.gstin_yn !== 'Y') {
      setValue('gstin', '');
      clearErrors('gstin');
    }
  }, [formValues.gstin_yn]);

  return (
    <View style={styles.container}>
      <CustomInnerPageHeader
        navigation={navigation}
        headerTitle={'Mapping Entry'}
        borderRadius={10}
      />
      {isLoading ? (
        <View style={styles.formContainer}>
          <CustomShimmerEffect
            count={10}
            height={60}
            width="100%"
            borderRadius={10}
          />
        </View>
      ) : (
        <>
          <KeyboardAwareScrollView
            style={{flex: 1}}
            enableOnAndroid
            extraScrollHeight={0}
            resetScrollToCoords={{x: 0, y: 0}}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{flexGrow: 1}}>
            <ScrollView
              style={styles.formContainer}
              contentContainerStyle={{paddingBottom: 50}}
              showsVerticalScrollIndicator={false}>
              {/* Depot Dropdown */}
              <View style={styles.formElement}>
                <Controller
                  control={control}
                  name="depot"
                  render={({field: {onChange, value}}) => (
                    <CustomDropdown
                      dataList={Array.isArray(depotList) ? depotList : []}
                      label="Depot"
                      setSelectedValue={(val: any) =>
                        onChange(val?.OrgCode || '')
                      }
                      selectedValue={
                        Array.isArray(depotList)
                          ? depotList.find(d => d.OrgCode === value)
                          : null
                      }
                      requiredStar={true}
                      lovValue="OrgName"
                      error={errors.depot?.message}
                      showLoaderContent={isDepotLoading}
                      readOnly={isDepotLoading}
                    />
                  )}
                />
              </View>
              {/* Name */}
              <View style={styles.formElement}>
                <Controller
                  control={control}
                  name="name"
                  render={({field: {onChange, value}}) => (
                    <CustomInputField
                      label="Name"
                      requiredStar={true}
                      value={value?.trim() || ''}
                      onChangeText={onChange}
                      error={errors.name?.message}
                      isFloatingLabel={false}
                    />
                  )}
                />
              </View>
              {/* Address 1 */}
              <View style={styles.formElement}>
                <Controller
                  control={control}
                  name="address1"
                  render={({field: {onChange, value}}) => (
                    <CustomInputField
                      label="Address 1"
                      requiredStar={true}
                      value={value?.trim() || ''}
                      onChangeText={onChange}
                      error={errors.address1?.message}
                      isFloatingLabel={false}
                    />
                  )}
                />
              </View>
              {/* Address 2 */}
              <View style={styles.formElement}>
                <Controller
                  control={control}
                  name="address2"
                  render={({field: {onChange, value}}) => (
                    <CustomInputField
                      label="Address 2"
                      requiredStar={false}
                      value={value?.trim() || ''}
                      onChangeText={onChange}
                      error={errors.address2?.message}
                      isFloatingLabel={false}
                    />
                  )}
                />
              </View>
              {/* Pincode */}
              <View style={styles.formElement}>
                <Controller
                  control={control}
                  name="pin"
                  render={({field: {onChange, value}}) => (
                    <CustomInputField
                      label="Pincode"
                      requiredStar={true}
                      value={value?.trim() || ''}
                      onChangeText={onChange}
                      keyboardType="numeric"
                      maxLength={6}
                      error={errors.pin?.message}
                      isFloatingLabel={false}
                    />
                  )}
                />
              </View>
              {/* Contact Person */}
              <View style={styles.formElement}>
                <Controller
                  control={control}
                  name="contactPerson"
                  render={({field: {onChange, value}}) => (
                    <CustomInputField
                      label="Contact Person"
                      requiredStar={true}
                      value={value?.trim() || ''}
                      onChangeText={onChange}
                      error={errors.contactPerson?.message}
                      isFloatingLabel={false}
                    />
                  )}
                />
              </View>
              {/* Phone No */}
              <View style={styles.formElement}>
                <Controller
                  control={control}
                  name="tel"
                  render={({field: {onChange, value}}) => (
                    <CustomInputField
                      label="Phone No"
                      requiredStar={true}
                      value={value?.trim() || ''}
                      onChangeText={onChange}
                      keyboardType="phone-pad"
                      maxLength={10}
                      error={errors.tel?.message}
                      isFloatingLabel={false}
                    />
                  )}
                />
              </View>
              {/* Email ID */}
              <View style={styles.formElement}>
                <Controller
                  control={control}
                  name="email"
                  render={({field: {onChange, value}}) => (
                    <CustomInputField
                      label="Email ID"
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
              {/* State Dropdown */}
              <View style={styles.formElement}>
                <Controller
                  control={control}
                  name="state"
                  render={({field: {onChange, value}}) => (
                    <CustomDropdown
                      dataList={stateList}
                      label="State"
                      setSelectedValue={(val: any) =>
                        onChange(val?.StateCode || '')
                      }
                      selectedValue={
                        stateList.find(s => s.StateCode === value) || null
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
              {/* GST Registered Dropdown */}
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
              {/* GSTIN (conditional) */}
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
              {/* Location */}
              <View style={styles.formElement}>
                <Controller
                  control={control}
                  name="location"
                  render={({field: {onChange, value}}) => (
                    <CustomInputField
                      label="Location"
                      requiredStar={true}
                      value={value?.trim() || ''}
                      onChangeText={onChange}
                      error={errors.location?.message}
                      isFloatingLabel={false}
                    />
                  )}
                />
              </View>
              {/* PAN No. */}
              <View style={styles.formElement}>
                <Controller
                  control={control}
                  name="panNo"
                  render={({field: {onChange, value}}) => (
                    <CustomInputField
                      label="PAN No."
                      requiredStar={true}
                      value={value?.trim() || ''}
                      onChangeText={onChange}
                      error={errors.panNo?.message}
                      isFloatingLabel={false}
                    />
                  )}
                />
              </View>
            </ScrollView>
          </KeyboardAwareScrollView>
          <CustomButton
            title="SUBMIT"
            onPress={handleSubmit(onSubmit as any)}
            isAPICall={isLoading}
            disabled={isLoading}
            radius={0}
            fontSize={14}
            paddingVertical={16}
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
            title="Mapping Entry"
            subtitle="Please wait while we process your mapping entry submission request"
          />
        </>
      )}
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.pageBackground,
  },
  formContainer: {
    padding: 10,
  },
  formElement: {
    marginBottom: 10,
  },
});
export default CCDistMappingEntry;
