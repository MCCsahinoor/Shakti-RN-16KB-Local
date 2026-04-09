import React, { useCallback, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import CustomInnerPageHeader from '../../../components/Header/CustomInnerPageHeader';
import { Colors } from '../../../theme/theme';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import CustomInputField from '../../../components/AllInputs/CustomInputField';
import CustomDropdown from '../../../components/AllInputs/CustomDropdown';
import CustomButton from '../../../components/AllInputs/CustomButtons';
import BouncyCheckbox from 'react-native-bouncy-checkbox';
import DealerInfoCard from '../Components/DeliveryLocation/DealerInfoCard';
import { DeliveryLocationRepository } from '../../../../infrastructure/repositories/AccountsWithBerger/DeliveryLocationRepository';
import { StateMasterListUseCase } from '../../../../domain/useCases/AccountsWithBerger/StateMasterListUseCase';
import { VirtualOrgListUseCase } from '../../../../domain/useCases/AccountsWithBerger/VirtualOrgListUseCase';
import { InsertDealerDeliveryLocationUseCase } from '../../../../domain/useCases/AccountsWithBerger/InsertDealerDeliveryLocationUseCase';
import { useFocusEffect } from '@react-navigation/native';
import { IStateItem } from '../../../../domain/entities/AccountsWithBerger/StateMasterList';
import { IVirtualOrgItem } from '../../../../domain/entities/AccountsWithBerger/VirtualOrgList';
import { AuthRepository } from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import { GetUserDetailsUseCase } from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import { useDispatch } from 'react-redux';
import {
  showAlertWithCallbacks,
  hideAlert,
} from '../../../../presentation/store/reducers/alertSlice';
import { AppDispatch } from '../../../../presentation/store';
import { CommonToastModel } from '../../../../presentation/utils/ToastMessageModel';
import { IDealerInfo } from '../../../../domain/entities/AccountsWithBerger/AddressDetailsAgainstBillTo';
import { IDealerWiseBillItem } from '../../../../domain/entities/AccountsWithBerger/DealerWiseBillToList';
import { DeliveryLocationInsertSchema } from '../../../../domain/schemas/DeliveryLocation/InsertDeliveryLocation.schema';
import {
  IDeliveryLocationInsertFormData,
  InitialDeliveryLocationInsertFormData,
} from '../../../../domain/repositories/IDeliveryLocationRepository';
import { SafeAreaView } from 'react-native-safe-area-context';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

const DeliveryLocationInsert = ({
  navigation,
  route,
}: {
  navigation: any;
  route: any;
}) => {
  const {
    headerInfo,
    dealerInfo,
  }: { headerInfo: IDealerWiseBillItem; dealerInfo: IDealerInfo } = route.params;
  const [panNotAvailable, setPanNotAvailable] = useState(true);
  const [gstinUnregistered, setGstinUnregistered] = useState(true);
  const [stateList, setStateList] = useState<IStateItem[]>([]);
  const [virtualOrgList, setVirtualOrgList] = useState<IVirtualOrgItem[]>([]);
  const [stateLoading, setStateLoading] = useState(false);
  const [virtualOrgLoading, setVirtualOrgLoading] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const {
    control,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
    clearErrors,
  } = useForm<IDeliveryLocationInsertFormData>({
    resolver: yupResolver(DeliveryLocationInsertSchema),
    defaultValues: InitialDeliveryLocationInsertFormData,
  });
  const deliveryLocationRepository = new DeliveryLocationRepository();
  const stateMasterListUseCase = new StateMasterListUseCase(
    deliveryLocationRepository,
  );
  const virtualOrgListUseCase = new VirtualOrgListUseCase(
    deliveryLocationRepository,
  );
  const insertDealerDeliveryLocationUseCase =
    new InsertDealerDeliveryLocationUseCase(deliveryLocationRepository);
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const dispatch = useDispatch<AppDispatch>();

  useFocusEffect(
    useCallback(() => {
      getStateMasterList();
      if (headerInfo.org_code) getVirtualOrgList(headerInfo.org_code);
    }, []),
  );

  const getStateMasterList = async () => {
    try {
      setStateLoading(true);
      const response = await stateMasterListUseCase.execute();
      if (response.result) {
        setStateList(response.result);
      }
    } catch (error) {
      console.log('Error in getStateMasterList:', error);
    } finally {
      setStateLoading(false);
    }
  };

  const getVirtualOrgList = async (org_code: string) => {
    try {
      setVirtualOrgLoading(true);
      const params = {
        OrgCode: org_code,
      };
      const response = await virtualOrgListUseCase.execute(params);
      if (response.result) {
        setValue(
          'virtualOrgs',
          response.result.map(org => ({
            vo_org_code: org.vo_org_code,
            org_name: org.org_name || '',
            isChecked: false,
          })),
        );
        setVirtualOrgList(response.result);
      }
    } catch (error) {
      console.log('Error in getVirtualOrgList:', error);
    } finally {
      setVirtualOrgLoading(false);
    }
  };

  const handleDeliveryLocationInsert = async (
    data: IDeliveryLocationInsertFormData,
  ) => {
    setIsLoading(true);
    try {
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) {
        dispatch(hideAlert());
        return;
      }
      const virtualOrgArray = data.virtualOrgs
        .filter(org => org.isChecked)
        .map(org => ({
          ddl_org_code: headerInfo.org_code,
          ddl_virtual_org: org.vo_org_code,
        }));
      const submitObject = {
        ddl_org_code: headerInfo.org_code,
        ddl_dealer_code: headerInfo?.dlr_dealer_code || '',
        ddl_bill_to_code: headerInfo?.dlr_bill_to || '',
        ddl_name: data.name,
        ddl_address_1: data.address1,
        ddl_address_2: data.address2 || '',
        ddl_city: data.city,
        ddl_state: data.selected_state_code,
        ddl_pincode: data.pin_code,
        ddl_approval_status: 'Pending',
        created_user: userDetails.userId,
        ddl_pan: data.pan || 'PANNOTAVBL',
        ddl_gstin: data.gstin || 'UNREGISTERED',
        dtlVirtualOrg: virtualOrgArray,
      };
      const response = await insertDealerDeliveryLocationUseCase.execute({
        jsonstr: JSON.stringify(submitObject),
      });

      if (response.ValidUserYN == 'Y') {
        if (response.NoOfRecord !== 0) {
          CommonToastModel(
            'success',
            response.Msg || 'Delivery location added successfully',
            3000,
          );
          navigation.goBack();
        } else {
          CommonToastModel(
            'error',
            response.Msg || 'Failed to add delivery location',
            2000,
          );
        }
      }
      dispatch(hideAlert());
    } catch (error) {
      console.log('error', error);
      dispatch(hideAlert());
    } finally {
      setIsLoading(false);
      dispatch(hideAlert());
    }
  };
  const onSubmit = (data: IDeliveryLocationInsertFormData) => {
    dispatch(
      showAlertWithCallbacks({
        isVisible: true,
        headerText: 'Insert Delivery Location',
        subHeaderText: 'Are you sure you want to add this delivery location?',
        confirmActionButtonText: 'Yes',
        skipButtonText: 'No',
        allowSkip: true,
        iconName: 'alert',
        onConfirm: () => {
          handleDeliveryLocationInsert(data);
        },
        onSkip: () => {
          dispatch(hideAlert());
        },
      }) as any,
    );
  };

  return (
    <View style={{ flex: 1 }}>
      <CustomInnerPageHeader
        navigation={navigation}
        headerTitle={'Add Delivery Location'}
        borderRadius={10}
      />
      <View style={styles.dealerInfoContainer}>
        <DealerInfoCard dealerInfo={headerInfo} />
      </View>
      <KeyboardAwareScrollView
        style={{ flex: 1 }}
        enableOnAndroid
        extraScrollHeight={100}
        resetScrollToCoords={{ x: 0, y: 0 }}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}>
        <View style={{ flex: 1 }}>
          <ScrollView
            style={styles.scrollView}
            contentContainerStyle={{ padding: 10, paddingBottom: 20 }}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled">
            <View style={styles.formElement}>
              <Controller
                control={control}
                name="name"
                render={({ field: { onChange, value } }) => (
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
                name="city"
                render={({ field: { onChange, value } }) => (
                  <CustomInputField
                    label="City"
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
                name="address1"
                render={({ field: { onChange, value } }) => (
                  <CustomInputField
                    label="Address Line 1"
                    requiredStar={true}
                    value={value.trim()}
                    onChangeText={onChange}
                    error={errors.address1?.message}
                    isFloatingLabel={false}
                  />
                )}
              />
            </View>
            <View style={styles.formElement}>
              <Controller
                control={control}
                name="address2"
                render={({ field: { onChange, value } }) => (
                  <CustomInputField
                    label="Address Line 2"
                    requiredStar={false}
                    value={value.trim()}
                    onChangeText={onChange}
                    error={errors.address2?.message}
                    isFloatingLabel={false}
                  />
                )}
              />
            </View>
            <View style={styles.formElement}>
              <Controller
                control={control}
                name="pin_code"
                render={({ field: { onChange, value } }) => (
                  <CustomInputField
                    label="Pincode"
                    requiredStar={true}
                    value={value.trim()}
                    onChangeText={onChange}
                    keyboardType="numeric"
                    maxLength={6}
                    error={errors.pin_code?.message}
                    isFloatingLabel={false}
                  />
                )}
              />
            </View>
            <View style={styles.formElement}>
              <Controller
                control={control}
                name="selected_state_code"
                render={({ field: { onChange, value } }) => (
                  <CustomDropdown
                    dataList={stateList}
                    label="State"
                    setSelectedValue={(val: any) => {
                      onChange(val?.state_code || '');
                    }}
                    selectedValue={
                      stateList.find(state => state.state_code === value) ||
                      null
                    }
                    requiredStar={true}
                    lovValue="state_name"
                    error={errors.selected_state_code?.message}
                    showLoaderContent={stateLoading}
                    readOnly={stateLoading}
                  />
                )}
              />
            </View>
            <View style={styles.formElement}>
              <Controller
                control={control}
                name="panNotAvailable"
                render={({ field: { onChange, value } }) => (
                  <BouncyCheckbox
                    fillColor={Colors.primary_shades_bg_5}
                    unFillColor={Colors.primary_tints_bg_10}
                    onPress={(isChecked: boolean) => {
                      onChange(!isChecked);
                      setPanNotAvailable(!isChecked);
                      setValue('pan', '');
                      if (!isChecked) {
                        clearErrors('pan');
                      }
                    }}
                    isChecked={!value}
                    size={20}
                    innerIconStyle={{ borderWidth: 1 }}
                    iconStyle={{ marginRight: -8, elevation: 2 }}
                    text="PAN Available?"
                    textStyle={{
                      fontSize: 12,
                      textDecorationLine: 'none',
                    }}
                    style={{ marginBottom: 10 }}
                  />
                )}
              />
            </View>
            <View style={styles.formElement}>
              <Controller
                control={control}
                name="pan"
                render={({ field: { onChange, value } }) => (
                  <CustomInputField
                    label="PAN"
                    requiredStar={!panNotAvailable}
                    value={value.trim()}
                    onChangeText={onChange}
                    maxLength={10}
                    readOnly={panNotAvailable}
                    error={!panNotAvailable ? errors.pan?.message : undefined}
                    isFloatingLabel={false}
                  />
                )}
              />
            </View>
            <View style={styles.formElement}>
              <Controller
                control={control}
                name="gstinUnregistered"
                render={({ field: { onChange, value } }) => (
                  <BouncyCheckbox
                    fillColor={Colors.primary_shades_bg_5}
                    unFillColor={Colors.primary_tints_bg_10}
                    onPress={(isChecked: boolean) => {
                      onChange(!isChecked);
                      setGstinUnregistered(!isChecked);
                      setValue('gstin', '');
                      if (!isChecked) {
                        clearErrors('gstin');
                      }
                    }}
                    isChecked={!value}
                    size={20}
                    innerIconStyle={{ borderWidth: 1 }}
                    iconStyle={{ marginRight: -8, elevation: 2 }}
                    text="GSTIN Registered?"
                    textStyle={{
                      fontSize: 12,
                      textDecorationLine: 'none',
                    }}
                    style={{ marginBottom: 10 }}
                  />
                )}
              />
            </View>
            <View style={styles.formElement}>
              <Controller
                control={control}
                name="gstin"
                render={({ field: { onChange, value } }) => (
                  <CustomInputField
                    label="GSTIN"
                    requiredStar={!gstinUnregistered}
                    value={value.trim()}
                    onChangeText={onChange}
                    maxLength={15}
                    readOnly={gstinUnregistered}
                    error={
                      !gstinUnregistered ? errors.gstin?.message : undefined
                    }
                    isFloatingLabel={false}
                  />
                )}
              />
            </View>
            <View>
              <View
                style={[
                  styles.virtualOrgSection,
                  errors.virtualOrgs && styles.virtualOrgSectionError,
                ]}>
                <View style={styles.sectionHeader}>
                  <Text style={styles.sectionTitle}>Virtual Organization:</Text>
                  <Text style={styles.requiredStar}>*</Text>
                </View>
                <View style={styles.checkboxContainer}>
                  {virtualOrgLoading ? (
                    <View style={styles.loadingContainer}>
                      <ActivityIndicator
                        size="small"
                        color={Colors.primary_shades_bg_4}
                      />
                      <Text style={styles.loadingText}>
                        Loading virtual organizations...
                      </Text>
                    </View>
                  ) : virtualOrgList && virtualOrgList.length > 0 ? (
                    virtualOrgList.map((org, index) => (
                      <Controller
                        key={org.vo_org_code}
                        control={control}
                        name={`virtualOrgs.${index}.isChecked`}
                        render={({ field: { onChange, value } }) => (
                          <BouncyCheckbox
                            fillColor={Colors.primary_shades_bg_5}
                            unFillColor={Colors.primary_tints_bg_10}
                            onPress={(isChecked: boolean) => {
                              onChange(isChecked);
                              const currentValues = watch('virtualOrgs');
                              const updatedValues = [...currentValues];
                              updatedValues[index] = {
                                ...updatedValues[index],
                                isChecked,
                              };
                              setValue('virtualOrgs', updatedValues, {
                                shouldValidate: true,
                              });
                              // Clear errors if at least one is checked
                              if (
                                isChecked ||
                                updatedValues.some(org => org.isChecked)
                              ) {
                                clearErrors('virtualOrgs');
                              }
                            }}
                            size={20}
                            innerIconStyle={{ borderWidth: 1 }}
                            iconStyle={{ marginRight: -8, elevation: 2 }}
                            text={org.org_name ? org.org_name : org.vo_org_code}
                            textStyle={{
                              fontSize: 14,
                              textDecorationLine: 'none',
                              color: Colors.textColor,
                            }}
                            style={styles.checkbox}
                          />
                        )}
                      />
                    ))
                  ) : (
                    <View style={styles.loadingContainer}>
                      <Text style={styles.loadingText}>No Data Found</Text>
                    </View>
                  )}
                </View>
              </View>
              {errors.virtualOrgs && (
                <Text style={styles.errorText}>
                  Please check atleast one Virtual Org.
                </Text>
              )}
            </View>
          </ScrollView>
        </View>
      </KeyboardAwareScrollView>
      <CustomButton
        title="SUBMIT"
        onPress={handleSubmit(onSubmit as any)}
        isAPICall={isLoading}
        disabled={isLoading}
        radius={0}
        fontSize={16}
        paddingVertical={14}
        paddingHorizontal={0}
        type="Flat"
        bgColor={Colors.primary_shades_bg_5}
        useGradient={true}
        gradientColors={[
          Colors.primary_shades_bg_2,
          Colors.primary_shades_bg_5,
        ]}
        iconName="send-o"
        iconFamily="FontAwesome"
        iconPosition="left"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
  },
  dealerInfoContainer: {
    margin: 5,
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollViewContent: {
    padding: 12,
    paddingBottom: 12,
  },
  formElement: {
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.textColor,
  },
  requiredStar: {
    color: Colors.RedColor,
    marginLeft: 4,
    fontSize: 14,
  },
  checkboxContainer: {
    marginBottom: 8,
  },
  checkbox: {
    marginBottom: 12,
    paddingVertical: 4,
  },
  errorText: {
    color: Colors.RedColor,
    fontSize: 12,
    marginTop: 4,
    marginBottom: 12,
    marginLeft: 4,
  },
  virtualOrgSection: {
    marginBottom: 4,
    backgroundColor: Colors.full_white,
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.color_gray,
  },
  virtualOrgSectionError: {
    borderColor: Colors.RedColor,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  loadingText: {
    marginLeft: 8,
    fontSize: 14,
    fontWeight: '500',
    color: Colors.color_gray,
  },
});

export default DeliveryLocationInsert;
