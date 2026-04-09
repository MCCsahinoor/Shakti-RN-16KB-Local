import React, { useState, useEffect } from 'react';
import {
    View,
    StyleSheet,
    ScrollView,
} from 'react-native';
import { Colors } from '../../theme/theme';
import GiftDeliveryAddressHeader from './Components/GiftDeliveryAddressHeader';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import CustomInputField from '../../components/AllInputs/CustomInputField';
import { GiftDeliveryAddressSchemas } from '../../../domain/schemas/GiftDeliveryAddress/GiftDeliveryAddress.schemas';
import CustomDropdown from '../../components/AllInputs/CustomDropdown';
import CustomButton from '../../components/AllInputs/CustomButtons';
import { BillingInfoRepository } from '../../../infrastructure/repositories/SakshamCCDistributor/BillingInfoRepository';
import { GetStateUseCase } from '../../../domain/useCases/SakshamCCDistributor/GetStateUseCase';
import { StateItem } from '../../../domain/entities/SakshamCCDistributor/StateResponse.entities';
import { showAlertWithCallbacks } from '../../store/reducers/alertSlice';
import { hideAlert } from '../../store/reducers/alertSlice';
import { AppDispatch } from '../../store';
import { useDispatch } from 'react-redux';
import { GiftDeliveryAddressUseCase } from '../../../domain/useCases/GiftDeliveryAddress/GiftDeliveryAddress.useCase';
import { GiftDeliveryAddressRepository } from '../../../infrastructure/repositories/GiftDeliveryAddress/GiftDeliveryAddress.repository';
import { useUserDetails } from '../../hooks/userDetailsHooks';
import { I_GiftDeliveryAddressFormDataRequest, I_GiftDeliveryAddressGetRequest, I_GiftDeliveryAddressInsert } from '../../../domain/repositories/IGiftDeliveryAddressRepository';
import { CommonToastModel } from '../../utils/ToastMessageModel';
import { COMMON_APP_ROUTE_NAME } from '../../routes/CommonAppRoutes';
import { GiftDeliveryAddressGetUseCase } from '../../../domain/useCases/GiftDeliveryAddress/GiftDeliveryAddressGet.useCase';
import { GetDeliveryAddressData } from '../../../domain/entities/DeliveryAddress/GetDeliveryAddress.entities';
import CustomShimmerEffect from '../../components/CustomShimmerEffect';

interface GiftDeliveryAddressFormData {
    name: string;
    address1: string;
    address2: string;
    city: string;
    zipCode: string;
    state: string;
    mobile: string;
    whatsapp: string;
    email: string;
}

const billingInfoRepository = new BillingInfoRepository();
const stateMasterListUseCase = new GetStateUseCase(billingInfoRepository);
const giftDeliveryAddressRepository = new GiftDeliveryAddressRepository();
const giftDeliveryAddressUseCase = new GiftDeliveryAddressUseCase(giftDeliveryAddressRepository);
const giftDeliveryAddressGetUseCase = new GiftDeliveryAddressGetUseCase(giftDeliveryAddressRepository);

const GiftDeliveryAddress: React.FC<any> = ({ navigation }) => {
    const [stateLoading, setStateLoading] = useState(false);
    const [stateList, setStateList] = useState<StateItem[]>([]);
    const dispatch = useDispatch<AppDispatch>();
    const { userDetails, fetchUserDetails } = useUserDetails();
    const [userDetailsData, setUserDetailsData] = useState<any>(null);
    const [isApiCalling, setIsApiCalling] = useState(false);
    const [isDetailsApiCalling, setIsDetailsApiCalling] = useState(false);

    useEffect(() => {
        getStateMasterList();
        if (!userDetailsData) {
            fetchUserDetails();
            setUserDetailsData(userDetails);
        }
    }, [userDetails]);

    useEffect(() => {
        if (userDetailsData && userDetailsData.default_dlr_code) {
            getGiftDeliveryAddress(userDetailsData.default_dlr_code);
        }
    }, [userDetailsData]);

    const {
        control,
        handleSubmit,
        formState: { errors },
        setValue,
        reset,
    } = useForm<GiftDeliveryAddressFormData>({
        resolver: yupResolver(GiftDeliveryAddressSchemas),
        mode: 'onChange',
        defaultValues: {
            name: '',
            address1: '',
            address2: '',
            city: '',
            zipCode: '',
            state: '',
            mobile: '',
            whatsapp: '',
            email: '',
        },
    });


    const getStateMasterList = async () => {
        try {
            setStateLoading(true);
            const response = await stateMasterListUseCase.execute();
            if (response.StateList) {
                setStateList(response.StateList);
            } else {
                setStateList([]);
            }
        } catch (error) {
            console.log('Error in getStateMasterList:', error);
        } finally {
            setStateLoading(false);
        }
    };

    const onSubmit = (data: GiftDeliveryAddressFormData) => {
        dispatch(
            showAlertWithCallbacks({
                isVisible: true,
                headerText: 'Gift Delivery Address',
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

    const getGiftDeliveryAddress = async (dealerCode: string) => {
        try {
            if (dealerCode) {
                setIsDetailsApiCalling(true);
                const formData: I_GiftDeliveryAddressGetRequest = {
                    dealerCode: dealerCode,
                }
                const response: I_GiftDeliveryAddressInsert = await giftDeliveryAddressGetUseCase.execute(formData);
                if (response.isValidUser === 'Y') {
                    if (response.NoOfRecord > 0) {
                        const addressData = response.data[0] as GetDeliveryAddressData;
                        setValue('name', addressData.Name || '');
                        setValue('address1', addressData.AddressLine1 || '');
                        setValue('address2', addressData.AddressLine2Landmark || '');
                        setValue('city', addressData.City || '');
                        setValue('zipCode', addressData.ZipCode || '');
                        setValue('state', addressData.State || '');
                        setValue('mobile', addressData.PhoneNo || '');
                        setValue('whatsapp', addressData.WhatsappNo || '');
                        setValue('email', addressData.EmailId || '');
                    }
                } else {
                    CommonToastModel('error', response.Msg, 4000);
                }
            }
        } catch (error: any) {
            CommonToastModel('error', error, 4000);
        } finally {
            setIsDetailsApiCalling(false);
        }
    };

    const onFinalSubmit = async (data: GiftDeliveryAddressFormData) => {
        try {
            const formData: I_GiftDeliveryAddressFormDataRequest = {
                ...data,
                dealerCode: userDetailsData.default_dlr_code,
            }
            setIsApiCalling(true);
            const response: I_GiftDeliveryAddressInsert = await giftDeliveryAddressUseCase.execute(formData);
            if (response.isValidUser === 'Y') {
                console.log('this is response ', response);
                CommonToastModel('success', response.Msg, 4000);
                navigation.replace('DrawerStack', { screen: COMMON_APP_ROUTE_NAME.HomeScreen });
                reset();
            } else {
                CommonToastModel('error', response.Msg, 4000);
            }
        } catch (error: any) {
            console.log('this is error ', error);
            CommonToastModel('error', error, 4000);
        } finally {
            setIsApiCalling(false);
        }
    };

    return (
        <View style={styles.container}>
            <GiftDeliveryAddressHeader title="Gift Delivery Address" subTitle="Please fill the address to proceed to dashboard" />
            <ScrollView>
                {isDetailsApiCalling ?
                    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                        <View style={{ ...styles.formContainer, width: '100%' }}>
                            <CustomShimmerEffect
                                count={9}
                                height={50}
                                width="100%"
                                borderRadius={8}
                            />
                        </View>
                    </View> :
                    <View style={styles.formContainer}>
                        <Controller
                            control={control}
                            name="name"
                            render={({ field: { onChange, value } }) => (
                                <CustomInputField
                                    label="Enter Name"
                                    requiredStar={true}
                                    value={value}
                                    onChangeText={onChange}
                                    multiline={false}
                                    error={errors.name?.message}
                                    isFloatingLabel={false}
                                />
                            )}
                        />
                        <Controller
                            control={control}
                            name="address1"
                            render={({ field: { onChange, value } }) => (
                                <CustomInputField
                                    label="Address 1"
                                    requiredStar={true}
                                    value={value}
                                    onChangeText={onChange}
                                    multiline={false}
                                    error={errors.address1?.message}
                                    isFloatingLabel={false}
                                />
                            )}
                        />
                        <Controller
                            control={control}
                            name="address2"
                            render={({ field: { onChange, value } }) => (
                                <CustomInputField
                                    label="Address 2"
                                    requiredStar={true}
                                    value={value}
                                    onChangeText={onChange}
                                    multiline={false}
                                    error={errors.address2?.message}
                                    isFloatingLabel={false}
                                />
                            )}
                        />
                        <Controller
                            control={control}
                            name="city"
                            render={({ field: { onChange, value } }) => (
                                <CustomInputField
                                    label="City"
                                    requiredStar={true}
                                    value={value}
                                    onChangeText={onChange}
                                    multiline={false}
                                    error={errors.city?.message}
                                    isFloatingLabel={false}
                                />
                            )}
                        />
                        <Controller
                            control={control}
                            name="zipCode"
                            render={({ field: { onChange, value } }) => (
                                <CustomInputField
                                    label="Pincode"
                                    requiredStar={true}
                                    value={value}
                                    onChangeText={onChange}
                                    multiline={false}
                                    error={errors.zipCode?.message}
                                    isFloatingLabel={false}
                                    maxLength={6}
                                    keyboardType='numeric'
                                />
                            )}
                        />
                        <Controller
                            control={control}
                            name="state"
                            render={({ field: { onChange, value } }) => (
                                <View style={{ marginBottom: 10 }}>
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
                                        showLoaderContent={stateLoading}
                                        readOnly={stateLoading}
                                    />
                                </View>
                            )}
                        />
                        <Controller
                            control={control}
                            name="mobile"
                            render={({ field: { onChange, value } }) => (
                                <CustomInputField
                                    label="Mobile No"
                                    requiredStar={true}
                                    value={value}
                                    onChangeText={onChange}
                                    multiline={false}
                                    error={errors.mobile?.message}
                                    isFloatingLabel={false}
                                    maxLength={10}
                                    keyboardType='numeric'
                                />
                            )}
                        />
                        <Controller
                            control={control}
                            name="whatsapp"
                            render={({ field: { onChange, value } }) => (
                                <CustomInputField
                                    label="Whatsapp No"
                                    requiredStar={true}
                                    value={value}
                                    onChangeText={onChange}
                                    multiline={false}
                                    error={errors.whatsapp?.message}
                                    isFloatingLabel={false}
                                    maxLength={10}
                                    keyboardType='numeric'
                                />
                            )}
                        />
                        <Controller
                            control={control}
                            name="email"
                            render={({ field: { onChange, value } }) => (
                                <CustomInputField
                                    label="Email"
                                    requiredStar={true}
                                    value={value}
                                    onChangeText={onChange}
                                    multiline={false}
                                    error={errors.email?.message}
                                    isFloatingLabel={false}
                                />
                            )}
                        />
                    </View>
                }
            </ScrollView>
            <CustomButton
                title="SUBMIT"
                onPress={handleSubmit(onSubmit)}
                isAPICall={isApiCalling}
                disabled={isApiCalling || isDetailsApiCalling}
                radius={0}
                fontSize={14}
                paddingVertical={12}
                paddingHorizontal={24}
                type="Flat"
                bgColor={Colors.primary_shades_bg_4}
            />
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
});

export default GiftDeliveryAddress;
