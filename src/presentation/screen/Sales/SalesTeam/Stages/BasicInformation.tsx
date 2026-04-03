import {Controller, Resolver, SubmitHandler, useForm} from 'react-hook-form';
import {SafeAreaView, ScrollView, StyleSheet, Text, View} from 'react-native';
import CustomInputField from '../../../../components/AllInputs/CustomInputField';
import {yupResolver} from '@hookform/resolvers/yup';
import CustomButton from '../../../../components/AllInputs/CustomButtons';
import {Colors, Fonts} from '../../../../theme/theme';
import {useDispatch, useSelector} from 'react-redux';
import {
  resetSalesTeamDetails,
  setSalesTeamDetails,
} from '../../../../store/reducers/salesTeamDetailsSlice';
import {AppDispatch} from '../../../../store';
import {BasicInformationSchema} from '../../../../../domain/schemas/SalesTeamDetails/BasicInformation.schema';
import CustomDatePicker from '../../../../components/AllInputs/CustomDatePicker';
import {useCallback, useEffect, useLayoutEffect, useRef, useState} from 'react';
import moment from 'moment';
import {RootState} from '../../../../store/rootReducer';
import React from 'react';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {
  IBasicInfo,
  initialBasicInfo,
} from '../../../../store/types/saleTeamDetails.interface';

const BasicInformation: React.FC<any> = ({}) => {
  const dispatch = useDispatch<AppDispatch>();
  const [toDateVisible, setToDateVisible] = useState(false);

  const allSalesTeamDetails = useSelector(
    (state: RootState) => state.salesTeamDetails,
  );

  const schemaResolver = yupResolver(
    BasicInformationSchema,
  ) as unknown as Resolver<IBasicInfo>;

  const {
    control,
    handleSubmit,
    formState: {errors},
    setValue,
    reset,
  } = useForm<IBasicInfo>({
    resolver: schemaResolver,
    mode: 'onChange',
    defaultValues: initialBasicInfo,
  });

  useEffect(() => {
    if (allSalesTeamDetails?.basicInfo) {
      const basicInfoData: any = allSalesTeamDetails.basicInfo;
      Object.keys(basicInfoData).forEach(key => {
        if (basicInfoData[key] !== undefined) {
          setValue(key as keyof IBasicInfo, basicInfoData[key]);
        }
      });
    }
  }, [allSalesTeamDetails.basicInfo, setValue]);

  const onSubmit: SubmitHandler<IBasicInfo> = data => {
    dispatch(
      setSalesTeamDetails({
        ...allSalesTeamDetails,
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
          name="person"
          render={({field: {onChange, value}}) => (
            <CustomInputField
              label="Enter Name"
              requiredStar={true}
              value={value}
              onChangeText={onChange}
              multiline={false}
              error={errors.person?.message}
              isFloatingLabel={false}
            />
          )}
        />

        <Controller
          control={control}
          name="mobileNumber"
          render={({field: {onChange, value}}) => (
            <CustomInputField
              label="Enter Mobile No"
              requiredStar={true}
              value={value}
              onChangeText={onChange}
              multiline={false}
              error={errors.mobileNumber?.message}
              isFloatingLabel={false}
              keyboardType="phone-pad"
              maxLength={10}
            />
          )}
        />

        <Controller
          control={control}
          name="dob"
          render={({field: {onChange, value}, fieldState: {error}}) => (
            <CustomDatePicker
              label="Enter the DOB"
              selectedDate={value || moment().format('DD/MM/YYYY')}
              onSelectDate={date => {
                setValue('dob', date);
                onChange(date);
              }}
              isVisible={toDateVisible}
              setIsVisible={setToDateVisible}
              paddingHorizontal={1}
              paddingBottom={8}
              paddingTop={1}
              showLabel={true}
              required={true}
              errorMessage={errors.dob?.message}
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

export default BasicInformation;

const styles = StyleSheet.create({
  container: {},
  scrollContent: {
    padding: 20,
    gap: 10,
    paddingBottom: 100,
  },
  buttonContainer: {
    padding: 16,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderColor: '#ddd',
  },
});
