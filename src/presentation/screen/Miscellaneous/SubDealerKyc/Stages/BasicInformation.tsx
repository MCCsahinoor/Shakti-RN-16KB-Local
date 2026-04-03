import {
  Controller,
  useForm,
  type Resolver,
  type SubmitHandler,
} from 'react-hook-form';
import {Text, View, KeyboardTypeOptions} from 'react-native';
import {yupResolver} from '@hookform/resolvers/yup';
import {SubDealerBasicInformationSchema} from '../../../../../domain/schemas/SubDealerKyc/BasicInformation.schema';
import CustomInputField from '../../../../components/AllInputs/CustomInputField';
import CustomButton from '../../../../components/AllInputs/CustomButtons';
import {Colors} from '../../../../theme/theme';
import {setSubDealerKyc} from '../../../../store/reducers/subDealerKycSlice';
import {RootState} from '../../../../store/rootReducer';
import {useDispatch, useSelector} from 'react-redux';
import {AppDispatch} from '../../../../store';
import {useEffect, useState} from 'react';
import CustomDropdown from '../../../../components/AllInputs/CustomDropdown';
import React from 'react';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {
  IBasicFormData,
  InitialBasicFormData,
} from '../../../../store/types/subDealer.interface';

const SubDealerBasicInformation: React.FC<any> = ({stateTypeData}: any) => {
  const schemaResolver = yupResolver(
    SubDealerBasicInformationSchema,
  ) as unknown as Resolver<IBasicFormData>;
  const {
    control,
    handleSubmit,
    formState: {errors},
    setValue,
  } = useForm<IBasicFormData>({
    resolver: schemaResolver,
    mode: 'onChange',
    defaultValues: InitialBasicFormData,
  });
  const dispatch = useDispatch<AppDispatch>();
  const allSubDealerKycDetails = useSelector(
    (state: RootState) => state.subDealerKycDetails,
  );

  useEffect(() => {
    if (allSubDealerKycDetails?.basicInfo) {
      const basicInfoData: any = allSubDealerKycDetails.basicInfo;
      Object.keys(basicInfoData).forEach(key => {
        if (basicInfoData[key] !== undefined && key !== 'KycStatus') {
          setValue(key as keyof IBasicFormData, basicInfoData[key]);
        }
      });
    }
  }, [allSubDealerKycDetails.basicInfo, setValue]);

  const onSubmit: SubmitHandler<IBasicFormData> = data => {
    dispatch(
      setSubDealerKyc({
        ...allSubDealerKycDetails,
        basicInfo: data,
        selectedTab: 'bankInformation',
      }),
    );
  };

  return (
    <View style={{flex: 1}}>
      <KeyboardAwareScrollView
        enableOnAndroid
        extraScrollHeight={80}
        resetScrollToCoords={{x: 0, y: 0}}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{flexGrow: 1, padding: 15, paddingBottom: 50}}>
        <Controller
          control={control}
          name="shopName"
          render={({field: {onChange, value}}) => (
            <CustomInputField
              label="Enter Shop Name"
              requiredStar={true}
              value={value}
              onChangeText={(text: string) => {
                onChange(text.trim());
              }}
              multiline={false}
              error={errors.shopName?.message}
              isFloatingLabel={false}
              readOnly={false}
            />
          )}
        />

        <Controller
          control={control}
          name="shopAddress1"
          render={({field: {onChange, value}}) => (
            <CustomInputField
              label="Enter Address1"
              requiredStar={true}
              value={value}
              onChangeText={(text: string) => {
                onChange(text.trim());
              }}
              multiline={false}
              error={errors.shopAddress1?.message}
              isFloatingLabel={false}
            />
          )}
        />

        <Controller
          control={control}
          name="shopAddress2"
          render={({field: {onChange, value}}) => (
            <CustomInputField
              label="Enter Address2"
              requiredStar={false}
              value={value}
              onChangeText={(text: string) => {
                onChange(text.trim());
              }}
              multiline={false}
              error={errors.shopAddress2?.message}
              isFloatingLabel={false}
            />
          )}
        />

        <Controller
          control={control}
          name="city"
          render={({field: {onChange, value}}) => (
            <CustomInputField
              label="Enter City"
              requiredStar={true}
              value={value}
              onChangeText={(text: string) => {
                onChange(text.trim());
              }}
              multiline={false}
              error={errors.city?.message}
              isFloatingLabel={false}
              maxLength={10}
            />
          )}
        />

        <Controller
          control={control}
          name="pin"
          render={({field: {onChange, value}}) => (
            <CustomInputField
              label="Enter Pin Code"
              requiredStar={true}
              value={value}
              onChangeText={(text: string) => {
                onChange(text.trim());
              }}
              multiline={false}
              error={errors.pin?.message}
              isFloatingLabel={false}
              keyboardType="phone-pad"
              maxLength={6}
            />
          )}
        />

        <View style={{paddingBottom: 10}}>
          <Controller
            control={control}
            name="state"
            render={({field: {onChange, value}}) => (
              <CustomDropdown
                label="State"
                dataList={stateTypeData}
                selectedValue={stateTypeData.find(
                  (option: any) => option.state_code === value,
                )}
                setSelectedValue={(val: any) => {
                  const stateCode = val?.state_code || '';
                  onChange(stateCode);
                }}
                lovValue="state_name"
                requiredStar={true}
                error={errors.state?.message}
              />
            )}
          />
        </View>

        <Controller
          control={control}
          name="mobileNo"
          render={({field: {onChange, value}}) => (
            <CustomInputField
              label="Enter Mobile No"
              requiredStar={true}
              value={value}
              onChangeText={(text: string) => {
                onChange(text.trim());
              }}
              multiline={false}
              error={errors.mobileNo?.message}
              isFloatingLabel={false}
              keyboardType="phone-pad"
              maxLength={10}
            />
          )}
        />

        <Controller
          control={control}
          name="ownerName"
          render={({field: {onChange, value}}) => (
            <CustomInputField
              label="Enter Owner Name"
              requiredStar={true}
              value={value}
              onChangeText={(text: string) => {
                onChange(text.trim());
              }}
              multiline={false}
              error={errors.ownerName?.message}
              isFloatingLabel={false}
            />
          )}
        />

        <Controller
          control={control}
          name="alternateMobileNo"
          render={({field: {onChange, value}}) => (
            <CustomInputField
              label="Enter Alternate Mobile No"
              requiredStar={false}
              value={value}
              onChangeText={(text: string) => {
                onChange(text.trim());
              }}
              multiline={false}
              error={errors.alternateMobileNo?.message}
              isFloatingLabel={false}
              keyboardType="phone-pad"
              maxLength={10}
            />
          )}
        />

        <Controller
          control={control}
          name="emailId"
          render={({field: {onChange, value}}) => (
            <CustomInputField
              label="Enter Email Id"
              requiredStar={true}
              value={value}
              onChangeText={(text: string) => {
                onChange(text.trim());
              }}
              multiline={false}
              error={errors.emailId?.message}
              isFloatingLabel={false}
            />
          )}
        />

        <Controller
          control={control}
          name="whatsappMobileNo"
          render={({field: {onChange, value}}) => (
            <CustomInputField
              label="Enter Whatsapp Mobile No"
              requiredStar={false}
              value={value}
              onChangeText={(text: string) => {
                onChange(text.trim());
              }}
              multiline={false}
              error={errors.whatsappMobileNo?.message}
              isFloatingLabel={false}
              keyboardType="phone-pad"
              maxLength={10}
            />
          )}
        />
      </KeyboardAwareScrollView>
      <CustomButton
        title="NEXT"
        onPress={handleSubmit(onSubmit)}
        isAPICall={false}
        disabled={false}
        radius={0}
        fontSize={14}
        paddingVertical={12}
        paddingHorizontal={24}
        type="Flat"
        bgColor={Colors.primary_shades_bg_4}
        useGradient={true}
        gradientColors={[Colors.GreenColor, Colors.color_dark_green]}
        iconName="arrow-right"
        iconFamily="FontAwesome"
        iconPosition="right"
      />
    </View>
  );
};

export default SubDealerBasicInformation;
