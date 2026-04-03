import React, {useState, useEffect, useRef} from 'react';
import {View, StyleSheet, TouchableOpacity} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {
  Controller,
  useForm,
  type Resolver,
  type SubmitHandler,
} from 'react-hook-form';
import {yupResolver} from '@hookform/resolvers/yup';
import {XpLeadBasicInformationSchema} from '../../../../domain/schemas/XpLeadEntry/BasicInformation.schema';
import {
  IBasicFormData,
  InitialBasicFormData,
} from '../../../store/types/xpLeadEntry.interface';
import CustomInputField from '../../../components/AllInputs/CustomInputField';
import CustomDropdown from '../../../components/AllInputs/CustomDropdown';
import CustomButton from '../../../components/AllInputs/CustomButtons';
import {Colors} from '../../../theme/theme';
import {
  setBasicInfo,
  updateBasicInfoField,
} from '../../../store/reducers/xpLeadEntrySlice';
import {RootState} from '../../../store/rootReducer';
import {XpLeadsRepository} from '../../../../infrastructure/repositories/XpLeads/XpLeadsRepository';
import {IXpLovItem} from '../../../../domain/entities/XpLeadEntry/XpLeadLovLists.entities';
import {useUserDetails} from '../../../hooks/userDetailsHooks';
import LottieView from 'lottie-react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {AppDispatch} from '../../../store';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {CommonToastModel} from '../../../utils/ToastMessageModel';

const XpLeadBasicInformation: React.FC = () => {
  const schemaResolver = yupResolver(
    XpLeadBasicInformationSchema,
  ) as unknown as Resolver<IBasicFormData>;

  const {
    control,
    handleSubmit,
    formState: {errors},
    setValue,
    watch,
  } = useForm<IBasicFormData>({
    resolver: schemaResolver,
    mode: 'onTouched',
    defaultValues: InitialBasicFormData,
  });

  const dispatch = useDispatch<AppDispatch>();
  const [selectedSalutation, setSelectedSalutation] =
    useState<IXpLovItem | null>(null);
  const [selectedLeadSource, setSelectedLeadSource] =
    useState<IXpLovItem | null>(null);
  const [selectedLanguage, setSelectedLanguage] = useState<IXpLovItem | null>(
    null,
  );

  const xpLeadEntryDetails = useSelector(
    (state: RootState) => state.XpLeadEntryDetails,
  );
  const xpLeadsRepository = new XpLeadsRepository();

  // Get LOV data from Redux store
  const {lovData, isLovDataLoading} = useSelector(
    (state: RootState) => state.XpLeadEntryDetails,
  );
  const salutationOptions = lovData.salutationList;
  const leadSourceOptions = lovData.leadCategoryList;
  const languageOptions = lovData.languageList;

  const {userDetails, fetchUserDetails} = useUserDetails();
  const [isValidating, setIsValidating] = useState(false);
  const [isValidated, setIsValidated] = useState(false);
  const hasInitializedForm = useRef(false);

  // Watch form fields
  const pinCodeValue = watch('pinCode');
  const cityValue = watch('city');
  const stateValue = watch('state');
  const firstNameValue = watch('firstName');
  const emailValue = watch('email');

  // Restore validation state from Redux - only when pincode value is present
  useEffect(() => {
    if (
      xpLeadEntryDetails?.basicInfo?.isPinCodeValidated &&
      pinCodeValue &&
      pinCodeValue.length === 6 &&
      pinCodeValue === xpLeadEntryDetails?.basicInfo?.pinCode
    ) {
      setIsValidated(true);
    }
  }, [xpLeadEntryDetails?.basicInfo?.isPinCodeValidated, pinCodeValue]);

  // Watch for pinCode changes - if user modifies the validated pincode, reset validation
  useEffect(() => {
    const savedPinCode = xpLeadEntryDetails?.basicInfo?.pinCode;
    // Only reset if there's a saved pincode, it's validated, values are loaded, and they differ
    if (
      savedPinCode &&
      xpLeadEntryDetails?.basicInfo?.isPinCodeValidated &&
      pinCodeValue &&
      pinCodeValue.length > 0 &&
      pinCodeValue !== savedPinCode &&
      isValidated
    ) {
      setIsValidated(false);
      dispatch(updateBasicInfoField({isPinCodeValidated: false}));
    }
  }, [pinCodeValue]);

  // Fetch user details once on mount
  useEffect(() => {
    fetchUserDetails();
  }, [fetchUserDetails]);

  // Initialize dropdowns when LOV data is loaded
  useEffect(() => {
    if (
      salutationOptions.length > 0 &&
      leadSourceOptions.length > 0 &&
      languageOptions.length > 0
    ) {
      // Prefer values from store if present; otherwise sensible defaults
      const storeSalCode = xpLeadEntryDetails?.basicInfo?.salutation || '';
      const storeLeadSrcCode = xpLeadEntryDetails?.basicInfo?.leadSource || '';
      const storeLangCode =
        xpLeadEntryDetails?.basicInfo?.selectedLanguage || '';

      const salSelected: IXpLovItem | null = storeSalCode
        ? salutationOptions.find(i => i.lov_code === storeSalCode) || null
        : null;
      setSelectedSalutation(salSelected);
      if (salSelected) {
        setValue('salutation', salSelected.lov_code, {shouldValidate: false});
      }

      let leadSrcSelected: IXpLovItem | null = null;
      if (storeLeadSrcCode) {
        leadSrcSelected =
          leadSourceOptions.find(i => i.lov_code === storeLeadSrcCode) || null;
      } else {
        // Default to 'Cold Leads' if available
        leadSrcSelected =
          leadSourceOptions.find(i => i.lov_code === 'Cold Leads') || null;
        // Dispatch default leadSource to store immediately without navigation
        if (leadSrcSelected) {
          dispatch(
            updateBasicInfoField({leadSource: leadSrcSelected.lov_code}),
          );
        }
      }
      setSelectedLeadSource(leadSrcSelected);
      if (leadSrcSelected) {
        setValue('leadSource', leadSrcSelected.lov_code, {
          shouldValidate: false,
        });
      }

      const langSelected: IXpLovItem | null = storeLangCode
        ? languageOptions.find(i => i.lov_code === storeLangCode) || null
        : null;
      setSelectedLanguage(langSelected);
      if (langSelected) {
        setValue('selectedLanguage', langSelected.lov_code, {
          shouldValidate: false,
        });
      }
    }
  }, [salutationOptions, leadSourceOptions, languageOptions]);

  const handlePincodeValidation = async (pincode: string) => {
    if (pincode.length === 6) {
      try {
        setIsValidating(true);
        setIsValidated(false);
        const response = await xpLeadsRepository.CustomerPinCode_get_Vr1({
          pinCode: pincode,
        });
        setIsValidating(false);
        if (response.ValidatePincodeData.length > 0) {
          console.log('this is response', response.ValidatePincodeData[0]);
          const cityData = response.ValidatePincodeData[0].pin_city;
          const stateData = response.ValidatePincodeData[0].pin_state;

          setIsValidated(true);

          // Update form values
          setValue('city', cityData, {shouldValidate: false});
          setValue('state', stateData, {shouldValidate: false});
          setValue('otherLocality', '', {shouldValidate: false});

          // Persist validation state and location data to Redux (including pincode)
          dispatch(
            updateBasicInfoField({
              pinCode: pincode,
              isPinCodeValidated: true,
              city: cityData,
              state: stateData,
              otherLocality: '',
            }),
          );

          CommonToastModel('success', 'Pincode validated successfully');
        } else {
          setIsValidating(false);
          setIsValidated(false);
          CommonToastModel('error', 'Invalid pincode. Please try again.');
        }
      } catch (error) {
        setIsValidating(false);
        setIsValidated(false);
        CommonToastModel(
          'error',
          'Failed to validate pincode. Please try again.',
        );
      }
    } else {
      setIsValidating(false);
      setIsValidated(false);
    }
  };

  const clearPinCode = () => {
    setValue('pinCode', '', {shouldValidate: false});
    setValue('city', '', {shouldValidate: false});
    setValue('state', '', {shouldValidate: false});
    setValue('otherLocality', '', {shouldValidate: false});
    setIsValidated(false);
    setIsValidating(false);
    dispatch(
      updateBasicInfoField({
        isPinCodeValidated: false,
        pinCode: '',
        city: '',
        state: '',
        otherLocality: '',
      }),
    );
  };

  const onSubmit: SubmitHandler<IBasicFormData> = data => {
    // Check if pincode is validated
    if (!isValidated) {
      CommonToastModel(
        'error',
        'Please validate the pincode before proceeding',
      );
      return;
    }
    // Dispatch to Redux store
    CommonToastModel('success', 'Basic information saved successfully', 2000);
    dispatch(setBasicInfo({...data, isPinCodeValidated: true}));
  };

  // Populate form with store data on mount (only once)
  useEffect(() => {
    if (xpLeadEntryDetails?.basicInfo && !hasInitializedForm.current) {
      const basicInfoData: any = xpLeadEntryDetails.basicInfo;
      Object.keys(basicInfoData).forEach(key => {
        if (basicInfoData[key] !== undefined) {
          setValue(key as keyof IBasicFormData, basicInfoData[key], {
            shouldValidate: false,
          });
        }
      });
      hasInitializedForm.current = true;
    }
  }, [xpLeadEntryDetails.basicInfo, setValue]);

  // Bind user details when available
  useEffect(() => {
    if (userDetails) {
      // Only set values if form fields are empty
      if (!firstNameValue && userDetails.userFullName) {
        setValue('firstName', userDetails.userFullName, {
          shouldValidate: false,
        });
      }
      if (!emailValue && userDetails.email) {
        setValue('email', userDetails.email, {shouldValidate: false});
      }
    }
  }, [userDetails, firstNameValue, emailValue]);

  return (
    <View style={{flex: 1}}>
      <KeyboardAwareScrollView
        enableOnAndroid
        extraScrollHeight={80}
        resetScrollToCoords={{x: 0, y: 0}}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{flexGrow: 1, paddingBottom: 50}}>
        <View style={styles.contentContainer}>
          {/* Salutation Dropdown */}
          <View style={styles.fieldContainer}>
            <Controller
              control={control}
              name="salutation"
              render={({field: {onChange, value}}) => (
                <CustomDropdown
                  dataList={salutationOptions}
                  label="Salutation"
                  setSelectedValue={(val: IXpLovItem | null) => {
                    setSelectedSalutation(val);
                    onChange(val?.lov_code || '');
                  }}
                  selectedValue={selectedSalutation}
                  requiredStar={true}
                  lovValue="lov_value"
                  placeholder="Select"
                  error={errors.salutation?.message}
                  showLoaderContent={isLovDataLoading}
                  readOnly={isLovDataLoading}
                />
              )}
            />
          </View>

          {/* Lead Source Dropdown */}
          <View style={styles.fieldContainer}>
            <Controller
              control={control}
              name="leadSource"
              render={({field: {onChange, value}}) => (
                <CustomDropdown
                  dataList={leadSourceOptions}
                  label="Lead Source"
                  setSelectedValue={(val: IXpLovItem | null) => {
                    setSelectedLeadSource(val);
                    onChange(val?.lov_code || '');
                    // Update store immediately so stepper reflects the change
                    if (val) {
                      dispatch(
                        updateBasicInfoField({leadSource: val.lov_code}),
                      );
                    }
                  }}
                  selectedValue={selectedLeadSource}
                  requiredStar={true}
                  lovValue="lov_value"
                  placeholder="Select"
                  error={errors.leadSource?.message}
                  showLoaderContent={isLovDataLoading}
                  readOnly={isLovDataLoading}
                />
              )}
            />
          </View>

          {/* First Name Input */}
          <View style={styles.fieldContainer}>
            <Controller
              control={control}
              name="firstName"
              render={({field: {onChange, value}}) => (
                <CustomInputField
                  label="First Name"
                  placeholder="Enter here"
                  value={value}
                  onChangeText={(text: string) => onChange(text)}
                  requiredStar={true}
                  isFloatingLabel={false}
                  error={errors.firstName?.message}
                />
              )}
            />
          </View>

          {/* Last Name Input */}
          <View style={styles.fieldContainer}>
            <Controller
              control={control}
              name="lastName"
              render={({field: {onChange, value}}) => (
                <CustomInputField
                  label="Last Name"
                  placeholder="Enter here"
                  value={value}
                  onChangeText={(text: string) => onChange(text)}
                  requiredStar={false}
                  isFloatingLabel={false}
                  error={errors.lastName?.message}
                />
              )}
            />
          </View>

          {/* Mobile Input */}
          <View style={styles.fieldContainer}>
            <Controller
              control={control}
              name="mobileNumber"
              render={({field: {onChange, value}}) => (
                <CustomInputField
                  label="Mobile"
                  placeholder="Enter here"
                  value={value}
                  onChangeText={(text: string) => onChange(text)}
                  requiredStar={true}
                  isFloatingLabel={false}
                  keyboardType="numeric"
                  maxLength={10}
                  error={errors.mobileNumber?.message}
                />
              )}
            />
          </View>

          {/* Pincode Input with Validate Button */}
          <View style={{marginBottom: 8}}>
            <View style={styles.pincodeInputContainer}>
              <View style={styles.pincodeInputWrapper}>
                <Controller
                  control={control}
                  name="pinCode"
                  render={({field: {onChange, value}}) => (
                    <CustomInputField
                      label="Pincode"
                      placeholder="Enter 6 digit"
                      value={value}
                      onChangeText={(text: string) => onChange(text)}
                      requiredStar={true}
                      isFloatingLabel={false}
                      keyboardType="numeric"
                      maxLength={6}
                      readOnly={isValidated}
                      error={errors.pinCode?.message}
                    />
                  )}
                />
              </View>
              <View style={styles.pincodeButtonWrapper}>
                {isValidating ? (
                  <LottieView
                    autoPlay
                    style={{width: 60, height: 40}}
                    source={require('../../../assets/lotty/contentLoader.json')}
                  />
                ) : isValidated ? (
                  <TouchableOpacity
                    onPress={clearPinCode}
                    activeOpacity={0.7}
                    style={styles.clearPincodeButton}>
                    <Ionicons name="close" size={24} color={Colors.color_red} />
                  </TouchableOpacity>
                ) : (
                  <CustomButton
                    title="VALIDATE"
                    onPress={() => handlePincodeValidation(pinCodeValue)}
                    isAPICall={false}
                    disabled={pinCodeValue.length !== 6}
                    radius={8}
                    fontSize={10}
                    paddingVertical={10}
                    paddingHorizontal={6}
                    type="Flat"
                    bgColor={Colors.primary_shades_bg_4}
                  />
                )}
              </View>
            </View>
          </View>

          {/* City (Read-only if populated) */}
          {cityValue && (
            <View style={styles.fieldContainer}>
              <Controller
                control={control}
                name="city"
                render={({field: {onChange, value}}) => (
                  <CustomInputField
                    label="City"
                    placeholder=""
                    value={value}
                    readOnly={true}
                    requiredStar={false}
                    isFloatingLabel={false}
                  />
                )}
              />
            </View>
          )}

          {/* State (Read-only if populated) */}
          {stateValue && (
            <View style={styles.fieldContainer}>
              <Controller
                control={control}
                name="state"
                render={({field: {onChange, value}}) => (
                  <CustomInputField
                    label="State"
                    placeholder=""
                    value={value}
                    readOnly={true}
                    requiredStar={false}
                    isFloatingLabel={false}
                  />
                )}
              />
            </View>
          )}

          {/* Other Locality (only if city is not populated) */}
          {!cityValue && (
            <View style={styles.fieldContainer}>
              <Controller
                control={control}
                name="otherLocality"
                render={({field: {onChange, value}}) => (
                  <CustomInputField
                    label="Other Locality"
                    placeholder="Other Locality"
                    value={value}
                    onChangeText={(text: string) => onChange(text)}
                    requiredStar={false}
                    isFloatingLabel={false}
                  />
                )}
              />
            </View>
          )}

          {/* Email Input */}
          <View style={styles.fieldContainer}>
            <Controller
              control={control}
              name="email"
              render={({field: {onChange, value}}) => (
                <CustomInputField
                  label="Email"
                  placeholder="Enter Email"
                  value={value}
                  onChangeText={(text: string) => onChange(text)}
                  requiredStar={false}
                  isFloatingLabel={false}
                  keyboardType="email-address"
                  error={errors.email?.message}
                />
              )}
            />
          </View>

          {/* Language Dropdown */}
          <View style={styles.fieldContainer}>
            <Controller
              control={control}
              name="selectedLanguage"
              render={({field: {onChange, value}}) => (
                <CustomDropdown
                  dataList={languageOptions}
                  label="Language"
                  setSelectedValue={(val: IXpLovItem | null) => {
                    setSelectedLanguage(val);
                    onChange(val?.lov_code || '');
                  }}
                  selectedValue={selectedLanguage}
                  requiredStar={true}
                  lovValue="lov_value"
                  placeholder="Select"
                  error={errors.selectedLanguage?.message}
                />
              )}
            />
          </View>
        </View>
      </KeyboardAwareScrollView>
      {/* Get Started Button */}
      <CustomButton
        title="Get Started"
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

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.full_white,
  },
  contentContainer: {
    padding: 16,
  },
  fieldContainer: {
    marginBottom: 8,
  },
  pincodeInputContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    gap: 10,
  },
  pincodeInputWrapper: {
    flex: 1,
  },
  pincodeButtonWrapper: {
    justifyContent: 'flex-end',
    paddingBottom: 12,
  },
  clearPincodeButton: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.color_red + '15',
    borderWidth: 1,
    borderColor: Colors.color_red + '20',
    borderRadius: 8,
    padding: 6,
  },
  buttonContainer: {
    marginTop: 18,
    alignItems: 'center',
  },
});
export default XpLeadBasicInformation;
