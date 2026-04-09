import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import Timeline from './Timeline';
import CustomInputField from '../../../../components/AllInputs/CustomInputField';
import CustomDropdown from '../../../../components/AllInputs/CustomDropdown';
import moment from 'moment';
import CustomDatePicker from '../../../../components/AllInputs/CustomDatePicker';
import DateTimePicker from '../../../../components/AllInputs/CustomTimePicker';
import { Controller, Resolver, SubmitHandler, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { TmsBookingSchema } from '../../../../../domain/schemas/TMSBooking/TmsBooking.schema';
import CustomButton from '../../../../components/AllInputs/CustomButtons';
import { Colors } from '../../../../theme/theme';
import { hideAlert, showAlertWithCallbacks } from '../../../../store/reducers/alertSlice';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '../../../../store';
import { useUserDetails } from '../../../../hooks/userDetailsHooks';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { TMSRepository } from '../../../../../infrastructure/repositories/TMS/tms.repositories';
import { TripBookingUseCase } from '../../../../../domain/useCases/TMS/TripBooking.useCase';
import { CommonToastModel } from '../../../../utils/ToastMessageModel';
import { IInsertDealerTripDetailsRes } from '../../../../../domain/repositories/ITMSRepository';
import { COMMON_APP_ROUTE_NAME } from '../../../../routes/CommonAppRoutes';
import { useNavigation } from '@react-navigation/native';

interface TripDetailsEntryProps {
    details: any;
    closeBookingModal: () => void,
    navigation: any,
}

const tripDays = [
    { label: 'Single', value: 'single' },
    { label: 'Multiple', value: 'multiple' },
];

interface FormData {
    trip_pick_up_address: string,
    trip_destination_address: string,
    approx_distance_in_km: string,
    approx_time_in_hour: string,
    number_of_person: string,
    booked_for: string,
    booked_for_mobile: string,
    booked_for_email: string,
    trip_days: string,
    trip_date: string,
    trip_time: string,
    remarks: string,
}

const TripDetailsEntry: React.FC<TripDetailsEntryProps> = ({ details, closeBookingModal, navigation }) => {
    const [asOnDateVisible, setAsOnDateVisible] = useState(false);
    const [tripTimeVisible, setTripTimeVisible] = useState(false);
    const dispatch = useDispatch<AppDispatch>();
    const { userDetails, fetchUserDetails } = useUserDetails();
    const [userDetailsData, setUserDetailsData] = useState<any>(null);
    const TripBooking = new TripBookingUseCase(new TMSRepository());
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        if (!userDetailsData) {
            fetchUserDetails();
            setUserDetailsData(userDetails);
        }
    }, [userDetails]);

    const {
        control,
        handleSubmit,
        formState: { errors },
        setValue,
        reset,
        watch,
    } = useForm<FormData>({
        resolver: yupResolver(TmsBookingSchema) as Resolver<FormData>,
        mode: 'onChange',
        defaultValues: {
            trip_pick_up_address: '',
            trip_destination_address: '',
            approx_distance_in_km: details.trip_distance,
            approx_time_in_hour: '',
            number_of_person: '',
            booked_for: '',
            booked_for_mobile: '',
            booked_for_email: '',
            trip_days: '',
            trip_date: moment().format('YYYY-MM-DD'),
            trip_time: '',
            remarks: '',
        },
    });



    const onSubmit: SubmitHandler<FormData> = data => {
        console.log(data);
        dispatch(
            showAlertWithCallbacks({
                isVisible: true,
                headerText: 'Are you sure!!',
                subHeaderText: 'Do you want to book this trip now ?',
                confirmActionButtonText: 'Yes',
                skipButtonText: 'No',
                allowSkip: true,
                iconName: 'alert',
                onConfirm: () => {
                    setIsLoading(true);
                    onFinaBookingData(data)
                },
                onSkip: () => {
                    dispatch(hideAlert());
                },
            }) as any,
        );
    };

    const onFinaBookingData = async (data: FormData) => {
        try {
            console.log(userDetailsData)
            const depotCode = userDetailsData?.userDepot[0].appl_depot_code;
            if (!depotCode) {
                CommonToastModel('error', 'Depot code not found', 5000);
                return;
            } 
            const userId = userDetailsData?.userId;
            const finalData = {
                depot_code: depotCode,
                booked_for: data.booked_for,
                booked_for_user_id: userId,
                booked_for_mobile: data.booked_for_mobile,
                booked_for_email: data.booked_for_email,
                booking_reason: "gold card facility",
                trip_datetime: data.trip_date + " " + data.trip_time,
                trip_type: data.trip_days,
                remarks: data.remarks,
                approx_distance_in_km: data.approx_distance_in_km,
                approx_time_in_hour: data.approx_time_in_hour,
                app_name: "ShaktiApp",
                trip_days: data.trip_days,
                trip_pick_up_address: data.trip_pick_up_address,
                trip_destination_address: data.trip_destination_address,
                number_of_person: data.number_of_person,
                location_details: details.trip_data.map((loc: { [x: string]: any; typ: any; }) => {
                    const { typ, ...rest } = loc;
                    return rest;
                })
            }
            console.log(finalData)
            const res: IInsertDealerTripDetailsRes = await TripBooking.execute(finalData);
            CommonToastModel('success', res.Msg, 5000);
            setTimeout(() => {
                dispatch(hideAlert());
                closeBookingModal();
                reset();
                navigation.navigate('MainStack', {
                    screen: COMMON_APP_ROUTE_NAME.TripDashboard,
                });
            }, 5300); 
        } catch (error: any) {
            CommonToastModel('error', error.message, 5000);
        } finally {
            setIsLoading(false);
        }

    }

    return (
        <View style={styles.mainContainer}>
            <ScrollView style={styles.container} showsVerticalScrollIndicator={true}>
                <Timeline wayFormattedAddress={details.trip_data} />
                <KeyboardAwareScrollView
                    enableOnAndroid
                    extraScrollHeight={100}
                    resetScrollToCoords={{ x: 0, y: 0 }}
                    keyboardShouldPersistTaps="handled"
                    contentContainerStyle={styles.keyboardScrollContent}
                    showsVerticalScrollIndicator={false}>
                    <View style={styles.formContainer}>
                        <Controller
                            control={control}
                            name="trip_pick_up_address"
                            render={({ field: { onChange, value } }) => (
                                <CustomInputField
                                    requiredStar={true}
                                    label="Pickup Address"
                                    placeholder="Enter here."
                                    value={value}
                                    onChangeText={onChange}
                                    multiline={true}
                                    readOnly={false}
                                    error={errors.trip_pick_up_address?.message}
                                    isFloatingLabel={false}
                                />
                            )}
                        />
                        <Controller
                            control={control}
                            name="trip_destination_address"
                            render={({ field: { onChange, value } }) => (
                                <CustomInputField
                                    label="Drop Address"
                                    requiredStar={true}
                                    placeholder="Enter here."
                                    value={value}
                                    onChangeText={onChange}
                                    multiline={true}
                                    readOnly={false}
                                    error={errors.trip_destination_address?.message}
                                    isFloatingLabel={false}
                                />
                            )}
                        />
                        <Controller
                            control={control}
                            name="approx_distance_in_km"
                            render={({ field: { onChange, value } }) => (
                                <CustomInputField
                                    label="Trip Distance (in Kms)"
                                    requiredStar={true}
                                    value={value}
                                    onChangeText={onChange}
                                    error={errors.approx_distance_in_km?.message}
                                    isFloatingLabel={false}
                                    keyboardType="numeric"
                                    readOnly={true}
                                />
                            )}
                        />
                        <Controller
                            control={control}
                            name="approx_time_in_hour"
                            render={({ field: { onChange, value } }) => (
                                <CustomInputField
                                    label="Trip Duration (in Hrs)"
                                    requiredStar={true}
                                    value={value}
                                    onChangeText={onChange}
                                    error={errors.approx_time_in_hour?.message}
                                    isFloatingLabel={false}
                                    keyboardType="numeric"
                                />
                            )}
                        />
                        <Controller
                            control={control}
                            name="number_of_person"
                            render={({ field: { onChange, value } }) => (
                                <CustomInputField
                                    label="Number of Persons"
                                    requiredStar={true}
                                    value={value}
                                    onChangeText={onChange}
                                    error={errors.number_of_person?.message}
                                    isFloatingLabel={false}
                                    keyboardType="numeric"
                                />
                            )}
                        />
                        <Controller
                            control={control}
                            name="booked_for"
                            render={({ field: { onChange, value } }) => (
                                <CustomInputField
                                    label="Primary traveler name"
                                    requiredStar={true}
                                    value={value}
                                    onChangeText={onChange}
                                    error={errors.booked_for?.message}
                                    isFloatingLabel={false}
                                />
                            )}
                        />
                        <Controller
                            control={control}
                            name="booked_for_mobile"
                            render={({ field: { onChange, value } }) => (
                                <CustomInputField
                                    label="Mobile Number"
                                    requiredStar={true}
                                    value={value}
                                    onChangeText={onChange}
                                    error={errors.booked_for_mobile?.message}
                                    isFloatingLabel={false}
                                    keyboardType="numeric"
                                    maxLength={10}
                                />
                            )}
                        />
                        <Controller
                            control={control}
                            name="booked_for_email"
                            render={({ field: { onChange, value } }) => (
                                <CustomInputField
                                    label="Email ID"
                                    requiredStar={true}
                                    value={value}
                                    onChangeText={onChange}
                                    error={errors.booked_for_email?.message}
                                    isFloatingLabel={false}
                                />
                            )}
                        />
                        <View style={styles.tripDaysContainer}>
                            <Controller
                                control={control}
                                name="trip_days"
                                render={({ field: { onChange, value } }) => (
                                    <CustomDropdown
                                        label="Trip Days"
                                        dataList={tripDays}
                                        selectedValue={
                                            tripDays.find(f => f.value === value) ||
                                            null
                                        }
                                        setSelectedValue={(val: any) => {
                                            onChange(val?.value || '');
                                        }}
                                        lovValue={'label'}
                                        requiredStar={true}
                                        showLoaderContent={false}
                                        readOnly={false}
                                        error={errors.trip_days?.message}
                                    />
                                )}
                            />
                        </View>
                        <View style={styles.tripDateContainer}>
                            <Controller
                                control={control}
                                name="trip_date"
                                render={({ field: { onChange, value } }) => (
                                    <CustomDatePicker
                                        label="Trip Date:"
                                        required={true}
                                        selectedDate={value}
                                        onSelectDate={onChange}
                                        isVisible={asOnDateVisible}
                                        setIsVisible={setAsOnDateVisible}
                                        paddingHorizontal={1}
                                        paddingBottom={2}
                                        paddingTop={1}
                                        showLabel={true}
                                        errorMessage={errors.trip_date?.message}
                                    />
                                )}
                            />
                        </View>
                        <Controller
                            control={control}
                            name="trip_time"
                            render={({ field: { onChange, value } }) => (
                                <DateTimePicker
                                    label="Trip Time:"
                                    onConfirm={onChange}
                                    isSelectedTime={value}
                                    isVisible={tripTimeVisible}
                                    setIsVisible={setTripTimeVisible}
                                    required={true}
                                    is24Hour={false}
                                    errorMessage={errors.trip_time?.message}
                                />
                            )}
                        />
                        <Controller
                            control={control}
                            name="remarks"
                            render={({ field: { onChange, value } }) => (
                                <CustomInputField
                                    label="Trip description"
                                    requiredStar={false}
                                    placeholder="Enter here."
                                    value={value}
                                    onChangeText={onChange}
                                    multiline={true}
                                    readOnly={false}
                                    isFloatingLabel={false}
                                />
                            )}
                        />
                    </View>
                </KeyboardAwareScrollView>
            </ScrollView>
            <CustomButton
                title="SUBMIT"
                onPress={handleSubmit(onSubmit as any)}
                isAPICall={isLoading}
                disabled={isLoading}
                radius={0}
                fontSize={15}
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
        </View>
    );
};

const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
    },
    container: {
        padding: 10,
        flex: 1,
    },
    keyboardScrollContent: {
        flexGrow: 1,
    },
    formContainer: {
        marginBottom: 30,
    },
    tripDaysContainer: {
        marginBottom: 10,
    },
    tripDateContainer: {
        marginBottom: 8,
    },
    text: {},
});

export default TripDetailsEntry;
