import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Fonts } from '../../../theme/theme';
import CustomInputField from '../../../components/AllInputs/CustomInputField';
import CustomDropdown from '../../../components/AllInputs/CustomDropdown';
import CustomButton from '../../../components/AllInputs/CustomButtons';
import { AddMultiUsersSchemas } from '../../../../domain/schemas/AddMultiUsers/AddMultiUsers.schemes';
import { yupResolver } from '@hookform/resolvers/yup';
import { Controller, useForm } from 'react-hook-form';
import { hideAlert, showAlertWithCallbacks } from '../../../store/reducers/alertSlice';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '../../../store';
import { AddMultiUserUseCase } from '../../../../domain/useCases/MultiUser/AddMultiUser.useCase';
import { MultiUserRepository } from '../../../../infrastructure/repositories/MultiUser/MultiUser.repository';
import { useUserDetails } from '../../../hooks/userDetailsHooks';
import { I_Add_Multi_User_Request, I_Add_Multi_User_Res } from '../../../../domain/repositories/IMultiUsers';
import { CommonToastModel } from '../../../utils/ToastMessageModel';
import CustomInnerPageHeader from '../../../components/Header/CustomInnerPageHeader';

interface AddMultiUserProps {
    navigation: any;
    route: any;
}

interface FormData {
    Req_Name: string;
    Mobile_No: string;
    Req_Email: string;
    Req_Full_Limited_Access: string;
}

interface AccessOption {
    value: string;
    label: string;
}


const AddMultiUserCase = new AddMultiUserUseCase(new MultiUserRepository());


const AddMultiUser: React.FC<AddMultiUserProps> = ({ navigation, route }) => {

    const item = route.params;

    const dispatch = useDispatch<AppDispatch>();
    const accessOptions: AccessOption[] = [
        { value: 'N', label: 'NO ACCESS' },
        { value: 'L', label: 'LIMITED ACCESS' },
        { value: 'F', label: 'FULL ACCESS' },
    ];
    const [userDetailsData, setUserDetailsData] = useState<any>(null);
    const { isLoading, userDetails, fetchUserDetails } = useUserDetails();
    const [isSubmitLoading, setIsSubmitLoading] = useState(false);

    const {
        control,
        handleSubmit,
        formState: { errors },
        setValue,
        reset,
    } = useForm<FormData>({
        resolver: yupResolver(AddMultiUsersSchemas),
        mode: 'onChange',
        defaultValues: {
            Req_Name: '',
            Mobile_No: '',
            Req_Email: '',
            Req_Full_Limited_Access: '',
        },
    });

    useEffect(() => {
        if (item) {
            setValue('Req_Name', item.data.ReqName);
            setValue('Mobile_No', item.data.ReqMobileNo);
            setValue('Req_Email', item.data.ReqEmail);
            setValue('Req_Full_Limited_Access', item.data.ReqFullLimitedAccess);
        }
    }, [item]);

    useEffect(() => {
        if (!userDetailsData) {
            fetchUserDetails();
            setUserDetailsData(userDetails);
        }
    }, [userDetails, isLoading]);

    const onSubmit = (data: FormData) => {
        dispatch(
            showAlertWithCallbacks({
                isVisible: true,
                headerText: 'Add Multi User',
                subHeaderText: 'Are you sure you want to submit the form?',
                confirmActionButtonText: 'Yes',
                skipButtonText: 'No',
                allowSkip: true,
                iconName: 'alert',
                onConfirm: () => {
                    setIsSubmitLoading(true);
                    addMultiUser(data, userDetailsData);
                },
                onSkip: () => {
                    dispatch(hideAlert());
                },
            }) as any,
        );
    };


    const addMultiUser = async (data: FormData, userDetailsData: any) => {
        try {
            const dataToSend: I_Add_Multi_User_Request = {
                ...data,
                Dlr_Code: userDetailsData?.dealerCode ?? "",
            }
            const res: I_Add_Multi_User_Res = await AddMultiUserCase.execute(dataToSend);
            if (res.NoOfRecord > 0) {
                CommonToastModel('success', res.Msg, 3000);
                reset();
            } else {
                CommonToastModel('error', res.Msg, 3000);
            }
            console.log(res);
        } catch (error: any) {
            CommonToastModel('error', error.message, 3000);
        } finally {
            setIsSubmitLoading(false);
        }
    }

    return (
        <SafeAreaView style={styles.container} edges={['bottom', 'left', 'right']}>
            <CustomInnerPageHeader navigation={navigation} headerTitle="Add Multi User" height={100} />

            <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
                <View style={styles.formContainer}>
                    <Controller
                        control={control}
                        name="Req_Name"
                        render={({ field: { onChange, value } }) => (
                            <CustomInputField
                                label="Name"
                                placeholder="Enter name"
                                requiredStar={true}
                                value={value}
                                onChangeText={onChange}
                                keyboardType="default"
                                isFloatingLabel={false}
                                error={errors.Req_Name?.message}
                            />
                        )}
                    />

                    <Controller
                        control={control}
                        name="Mobile_No"
                        render={({ field: { onChange, value } }) => (
                            <CustomInputField
                                label="Phone No."
                                placeholder="Enter phone number"
                                requiredStar={true}
                                value={value}
                                onChangeText={onChange}
                                keyboardType="phone-pad"
                                maxLength={10}
                                isFloatingLabel={false}
                                error={errors.Mobile_No?.message}
                            />
                        )}
                    />

                    <Controller
                        control={control}
                        name="Req_Email"
                        render={({ field: { onChange, value } }) => (
                            <CustomInputField
                                label="Email"
                                placeholder="Enter email"
                                requiredStar={true}
                                value={value}
                                onChangeText={onChange}
                                keyboardType="email-address"
                                isFloatingLabel={false}
                                error={errors.Req_Email?.message}
                            />
                        )}
                    />

                    <Controller
                        control={control}
                        name="Req_Full_Limited_Access"
                        render={({ field: { onChange, value } }) => (
                            <CustomDropdown
                                dataList={accessOptions}
                                label="Access"
                                setSelectedValue={(val: any) => {
                                    onChange(val?.value || '');
                                }}
                                selectedValue={
                                    accessOptions.find(state => state.value === value) ||
                                    null
                                }
                                requiredStar={true}
                                lovValue="label"
                                placeholder="Select One"
                                error={errors.Req_Full_Limited_Access?.message}
                            />
                        )}
                    />

                    <View style={styles.buttonContainer}>
                        <CustomButton
                            title="SUBMIT"
                            onPress={handleSubmit(onSubmit)}
                            isAPICall={isSubmitLoading}
                            disabled={isSubmitLoading}
                            radius={8}
                            fontSize={14}
                            paddingVertical={12}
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
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollView: {
        flex: 1,
        padding: 16,
    },
    inputCardCustom: {
        backgroundColor: Colors.full_white,
        borderRadius: 12,
        padding: 16,
        marginBottom: 10,
        shadowColor: Colors.dark_black,
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    formContainer: {
        gap: 0,
    },
    buttonContainer: {
        marginTop: 20,
        width: '100%',
    },
});

export default AddMultiUser;
