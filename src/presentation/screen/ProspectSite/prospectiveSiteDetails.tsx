import {Dimensions, StyleSheet, View} from 'react-native';
import CustomInnerPageHeader from '../../components/Header/CustomInnerPageHeader';
import {Colors} from '../../theme/theme';
import {Controller, SubmitHandler, useForm} from 'react-hook-form';
import CustomInputField from '../../components/AllInputs/CustomInputField';
import {yupResolver} from '@hookform/resolvers/yup';
import CustomButton from '../../components/AllInputs/CustomButtons';
import CustomDropdown from '../../components/AllInputs/CustomDropdown';
import {ProspectDeatilsSchema} from '../../../domain/schemas/ProspectSite/ProspectSiteDetails';
import {useCallback, useEffect, useState} from 'react';
import {SubDealerKycRepository} from '../../../infrastructure/repositories/SubDealerKyc/subDealerKycRepository';
import {AuthRepository} from '../../../infrastructure/repositories/AuthRepository/AuthRepository';
import {GetUserDetailsUseCase} from '../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import {AppDispatch} from '../../store';
import {useDispatch} from 'react-redux';
import {
  hideAlert,
  showAlertWithCallbacks,
} from '../../store/reducers/alertSlice';
import {ProspectiveSiteRepository} from '../../../infrastructure/repositories/ProspectiveSite/prospectiveSiteRepository';
import {GetProspectiveSubmitUseCase} from '../../../domain/useCases/ProspectSite/ProspectiveSubmit.UseCase';
import {useUserDetails} from '../../hooks/userDetailsHooks';
import {useFocusEffect} from '@react-navigation/native';
import {CommonToastModel} from '../../utils/ToastMessageModel';
import {COMMON_APP_ROUTE_NAME} from '../../routes/CommonAppRoutes';
import {GetProspectiveDetailsUseCase} from '../../../domain/useCases/ProspectSite/ProspectiveDetails.UseCase';
import {ProspectDetailsProps} from '../../../domain/entities/ProspectSite/ProspectDataDetails';
import {I_Prospective_Submit_Request} from '../../../domain/repositories/IProspectSiteRepository';
import CustomShimmerEffect from '../../components/CustomShimmerEffect';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import React from 'react';
import {StateListUseCase} from '../../../domain/useCases/SubDealerKyc/StateListUseCase';

interface FormData {
  customerName: string;
  siteAddress: string;
  siteCity: string;
  town: string;
  pin: string;
  state: string;
  mobileNo: string;
  landmark: string;
  projectValue: string;
}

const ProspectSiteDetails = ({navigation, route}: any) => {
  const [isTypeLoading, setIsTypeLoading] = useState(false);
  const subDealerKycRepository = new SubDealerKycRepository();
  const stateListUseCase = new StateListUseCase(subDealerKycRepository);
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const [isApiCall, setIsApiCall] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const dispatch = useDispatch<AppDispatch>();
  const [stateList, setStateList] = useState<any>([]);
  const [prospectiveSiteData, setProspectiveSiteData] = useState<
    ProspectDetailsProps[]
  >([]);

  const prospectiveSiteRepository = new ProspectiveSiteRepository();
  const ContratorSiteSubmitUseCase = new GetProspectiveSubmitUseCase(
    prospectiveSiteRepository,
  );
  const prospectiveSiteDetails = new GetProspectiveDetailsUseCase(
    prospectiveSiteRepository,
  );
  const {userDetails, fetchUserDetails} = useUserDetails();
  const [userDetailsData, setUserDetailsData] = useState<any>(null);
  const [showInput, setShowInput] = useState<boolean>(true);

  const {
    control,
    handleSubmit,
    formState: {errors},
    setValue,
    reset,
    watch,
  } = useForm<FormData>({
    resolver: yupResolver(ProspectDeatilsSchema),
    mode: 'onChange',
    defaultValues: {
      customerName: '',
      siteAddress: '',
      siteCity: '',
      town: '',
      state: '',
      pin: '',
      landmark: '',
      mobileNo: '',
      projectValue: '',
    },
  });

  useEffect(() => {
    if (!userDetailsData) {
      fetchUserDetails();
      setUserDetailsData(userDetails);
    }
  }, [userDetails, isLoading]);

  useFocusEffect(
    useCallback(() => {
      const prospectId = route?.params?.prospectItem?.plId || null;
      const prospectUpdate = route?.params?.prospectItem?.updatableYN || null;

      fetchSubDealerKycList();
      if (prospectId) fetchProspectDetails(prospectId);
      if (prospectUpdate) setShowInput(prospectUpdate === 'Y' ? true : false);
      return () => {
        setIsApiCall(false);
        setStateList([]);
        setProspectiveSiteData([]);
      };
    }, []),
  );

  const fetchSubDealerKycList = async () => {
    try {
      setIsApiCall(true);
      setIsLoading(true);
      const SubDealerKycData = await stateListUseCase.execute();
      setStateList(SubDealerKycData.data);
    } catch (error) {
      setIsLoading(false);
    } finally {
      setIsLoading(false);
    }
  };

  // Details mode API calling
  const onSubmit: SubmitHandler<I_Prospective_Submit_Request> = data => {
    dispatch(
      showAlertWithCallbacks({
        isVisible: true,
        headerText: 'Prospect Site Details',
        subHeaderText: 'Are you sure you want to submit the form?',
        confirmActionButtonText: 'Yes',
        skipButtonText: 'No',
        allowSkip: true,
        iconName: 'alert',
        onConfirm: () => {
          onFinalSubmit(data);
        },
        onSkip: () => {
          dispatch(hideAlert());
        },
      }) as any,
    );
  };

  const onFinalSubmit = (data: I_Prospective_Submit_Request) => {
    fetchProspectSubmit(data);
  };

  const fetchProspectSubmit = async (data: any) => {
    try {
      setIsLoading(true);

      const params = {
        plId: (prospectiveSiteData as any).plId || 0,
        plCustomerName: data.plCustomerName || data.customerName,
        plAddress: data.plAddress || data.siteAddress,
        plState: data.plState || data.state,
        plCity: data.plCity || data.siteCity,
        plTown: data.plTown || data.town,
        plLandmark: data.plLandmark || data.landmark,
        plPin: data.plPin || data.pin,
        plMobile: data.plMobile || data.mobileNo,
        plProjectValue: data.plProjectValue || data.projectValue,
        createdUser: data.createdUser || userDetailsData?.default_dlr_code,
      };

      const ProspectiveSiteSubmit = await ContratorSiteSubmitUseCase.execute(
        params,
      );
      CommonToastModel('success', ProspectiveSiteSubmit.Msg, 5000);
      navigation.navigate('DrawerStack', {
        screen: COMMON_APP_ROUTE_NAME.ProspectSiteList,
      });
    } catch (error: any) {
      CommonToastModel('error', error.message, 5000);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchProspectDetails = async (prospectId: any) => {
    try {
      setIsApiCall(true);
      const params = {pl_id: prospectId || 0};
      setIsLoading(true);
      const prospectiveDeatilsData = await prospectiveSiteDetails.execute(
        params,
      );
      const prospectiveDetails = prospectiveDeatilsData?.data;
      setProspectiveSiteData(prospectiveDetails);
      populateFormWithExistingData(prospectiveDetails);
    } catch (error: any) {
      CommonToastModel('error', error.message, 5000);
    } finally {
      setIsLoading(false);
    }
  };

  const populateFormWithExistingData = (
    prospectiveDetails: ProspectDetailsProps,
  ) => {
    setValue('customerName', prospectiveDetails.plCustomerName.trim() || '');
    setValue('siteAddress', prospectiveDetails.plAddress.trim() || '');
    setValue('town', prospectiveDetails.plTown.trim() || '');
    setValue('siteCity', prospectiveDetails.plCity.trim() || '');
    setValue('pin', prospectiveDetails.plPin.trim() || '');
    setValue('landmark', prospectiveDetails.plLandmark.trim() || '');
    setValue('state', prospectiveDetails.plState.trim() || '');
    setValue('mobileNo', prospectiveDetails.plMobile.trim() || '');
    setValue('projectValue', prospectiveDetails.projectValue.trim() || '');
  };

  return (
    <View style={{flex: 1}}>
      <CustomInnerPageHeader
        navigation={navigation}
        headerTitle={'Prospect Site Details'}
        borderRadius={10}
      />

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
        <React.Fragment>
          <KeyboardAwareScrollView
            // viewIsInsideTabBar={true}
            enableAutomaticScroll={true}
            enableOnAndroid
            resetScrollToCoords={{x: 10, y: 10}}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{
              flexGrow: 1,
              padding: 10,
              height: Dimensions.get('window').height - 130,
            }}
            // extraHeight={100}
            extraScrollHeight={100}>
            <View style={{flex: 1}}>
              <View style={{marginBottom: 8}}>
                <Controller
                  control={control}
                  name="customerName"
                  render={({field: {onChange, value}}) => (
                    <CustomInputField
                      label="Enter Customer Name "
                      requiredStar={true}
                      value={value}
                      onChangeText={onChange}
                      multiline={false}
                      error={errors.customerName?.message}
                      isFloatingLabel={false}
                      readOnly={!showInput}
                    />
                  )}
                />
              </View>
              <View style={{marginBottom: 8}}>
                <Controller
                  control={control}
                  name="siteAddress"
                  render={({field: {onChange, value}}) => (
                    <CustomInputField
                      label="Enter Site Address"
                      requiredStar={true}
                      value={value}
                      onChangeText={onChange}
                      multiline={false}
                      error={errors.siteAddress?.message}
                      isFloatingLabel={false}
                      readOnly={!showInput}
                    />
                  )}
                />
              </View>
              <View style={{marginBottom: 8}}>
                <Controller
                  control={control}
                  name="siteCity"
                  render={({field: {onChange, value}}) => (
                    <CustomInputField
                      label="Enter Site City"
                      requiredStar={true}
                      value={value}
                      onChangeText={onChange}
                      multiline={false}
                      error={errors.siteCity?.message}
                      isFloatingLabel={false}
                      readOnly={!showInput}
                    />
                  )}
                />
              </View>
              <View style={{marginBottom: 8}}>
                <Controller
                  control={control}
                  name="town"
                  render={({field: {onChange, value}}) => (
                    <CustomInputField
                      label="Enter Town Name"
                      requiredStar={true}
                      value={value}
                      onChangeText={onChange}
                      multiline={false}
                      error={errors.town?.message}
                      isFloatingLabel={false}
                      maxLength={10}
                      readOnly={!showInput}
                    />
                  )}
                />
              </View>
              <View style={{marginBottom: 8}}>
                <Controller
                  control={control}
                  name="pin"
                  render={({field: {onChange, value}}) => (
                    <CustomInputField
                      label="Enter Pin Code "
                      requiredStar={true}
                      value={value}
                      onChangeText={onChange}
                      multiline={false}
                      error={errors.pin?.message}
                      isFloatingLabel={false}
                      keyboardType="phone-pad"
                      maxLength={10}
                      readOnly={!showInput}
                    />
                  )}
                />
              </View>
              <View style={{marginBottom: 8}}>
                <Controller
                  control={control}
                  name="mobileNo"
                  render={({field: {onChange, value}}) => (
                    <CustomInputField
                      label="Enter Mobile No"
                      requiredStar={true}
                      value={value}
                      onChangeText={onChange}
                      multiline={false}
                      error={errors.mobileNo?.message}
                      isFloatingLabel={false}
                      keyboardType="phone-pad"
                      maxLength={10}
                      readOnly={!showInput}
                    />
                  )}
                />
              </View>
              <View style={{marginBottom: 8}}>
                <Controller
                  control={control}
                  name="landmark"
                  render={({field: {onChange, value}}) => (
                    <CustomInputField
                      label="Enter the Landmark "
                      requiredStar={true}
                      value={value}
                      onChangeText={onChange}
                      multiline={false}
                      error={errors.landmark?.message}
                      isFloatingLabel={false}
                      readOnly={!showInput}
                      // maxLength={10}
                    />
                  )}
                />
              </View>
              <View style={{marginBottom: 8}}>
                <Controller
                  control={control}
                  name="projectValue"
                  render={({field: {onChange, value}}) => (
                    <CustomInputField
                      label="Enter Approx  Project Value"
                      requiredStar={true}
                      value={value}
                      onChangeText={onChange}
                      multiline={false}
                      error={errors.projectValue?.message}
                      isFloatingLabel={false}
                      keyboardType="phone-pad"
                      maxLength={10}
                      readOnly={!showInput}
                    />
                  )}
                />
              </View>
              <View style={{paddingBottom: 10}}>
                <Controller
                  control={control}
                  name="state"
                  render={({field: {onChange, value}}) => (
                    <CustomDropdown
                      label="State"
                      dataList={stateList}
                      selectedValue={stateList.find(
                        (option: any) => option.state_code === value,
                      )}
                      setSelectedValue={(val: any) => {
                        onChange(val?.state_code || '');
                      }}
                      lovValue="state_name"
                      requiredStar={true}
                      showLoaderContent={isTypeLoading}
                      error={errors.state?.message}
                      readOnly={!showInput}
                    />
                  )}
                />
              </View>
            </View>
            {/* </ScrollView> */}
          </KeyboardAwareScrollView>

          {showInput && (
            <CustomButton
              title="SUBMIT"
              onPress={handleSubmit(onSubmit as any)}
              isAPICall={false}
              disabled={!showInput}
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
          )}
        </React.Fragment>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  loadingContainer: {
    marginTop: 10,
    marginHorizontal: 12,
  },
});

export default ProspectSiteDetails;
