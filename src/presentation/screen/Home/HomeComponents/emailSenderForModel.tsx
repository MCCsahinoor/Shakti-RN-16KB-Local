import React, { useEffect, useState } from 'react';
import { Modal, View, Text, StyleSheet, Platform, Keyboard } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import CustomButton from '../../../components/AllInputs/CustomButtons';
import { Colors, Fonts } from '../../../theme/theme';
import CustomToastUI from '../../../components/CustomToastUI';
import { DailyInvoiceMailEntities } from '../../../../domain/entities/Auth/DailyInvoiceMai';
import CustomInputField from '../../../components/AllInputs/CustomInputField';
import { DailyInvoiceMailSchema } from '../../../../domain/schemas/DailyInvoiceMail/DailyInvoiceMail.schema';
import { hideAlert, showAlertWithCallbacks } from '../../../store/reducers/alertSlice';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '../../../store';
import { AuthRepository } from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import { MailInvoiceUpdate } from '../../../../domain/useCases/auth/DailyInvoiceMail/MailInvoiceUpdate.useCase';
import { CommonToastModel } from '../../../utils/ToastMessageModel';
import { I_DailyInvoiceMailUpdate, I_DailyInvoiceMailUpdateResponse } from '../../../../domain/repositories/IAuthRepository';
import BouncyCheckbox from 'react-native-bouncy-checkbox';

const ANDROID_VERSION = Platform.Version;

interface EmailSenderForModelProps {
    visible: boolean;
    onCancel: () => void;
    onSubmit: (isSuccess: boolean) => void;
    mailChangeNote: DailyInvoiceMailEntities | null;
    userDetailsData: any;
}

interface FormData {
    mail_id: string;
    confirm_mail_id: string;
}

const EmailSenderForModel: React.FC<EmailSenderForModelProps> = ({
    visible,
    onCancel,
    onSubmit,
    mailChangeNote,
    userDetailsData,
}) => {
    const dispatch = useDispatch<AppDispatch>();
    const {
        control,
        handleSubmit,
        formState: { errors, isValid },
        reset,
        watch,
    } = useForm<FormData>({
        resolver: yupResolver(DailyInvoiceMailSchema),
        mode: 'onChange',
        defaultValues: {
            mail_id: '',
            confirm_mail_id: '',
        },
    });
    const authRepository = new AuthRepository();
    const mailInvoiceUpdate = new MailInvoiceUpdate(authRepository);
    const [isApiCalling, setIsApiCalling] = useState(false);
    const [keyboardHeight, setKeyboardHeight] = useState(0);
    const [isKeyboardVisible, setIsKeyboardVisible] = useState(false);
    const [isChangeEmailId, setIsChangeEmailId] = useState({ yes: false, no: false });


    useEffect(() => {
        if (mailChangeNote && mailChangeNote.AccountMailId === '') {
            setIsChangeEmailId({ yes: true, no: false });
        } else {
            setIsChangeEmailId({ yes: false, no: false });
        }
    }, [mailChangeNote]);


    useEffect(() => {
        if (!visible) return;

        const showEvent = Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow';
        const hideEvent = Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide';

        const keyboardShowListener = Keyboard.addListener(showEvent, e => {
            const newHeight = e.endCoordinates.height;
            // Only update if there's a significant change to avoid unnecessary re-renders
            if (Math.abs(newHeight - keyboardHeight) > 10) {
                setKeyboardHeight(newHeight);
                setIsKeyboardVisible(true);
            }
        });

        const keyboardHideListener = Keyboard.addListener(hideEvent, () => {
            setKeyboardHeight(0);
            setIsKeyboardVisible(false);
        });

        return () => {
            keyboardShowListener?.remove();
            keyboardHideListener?.remove();
        };
    }, [visible, keyboardHeight]);

    useEffect(() => {
        if (!visible) {
            // Reset keyboard state when modal closes
            setKeyboardHeight(0);
            setIsKeyboardVisible(false);
        }
    }, [visible, keyboardHeight, isKeyboardVisible]);



    const handleFormSubmit = (data: FormData) => {
        try {
            dispatch(
                showAlertWithCallbacks({
                    isVisible: true,
                    headerText: 'DAILY INVOICE MAIL SUBMIT',
                    subHeaderText: `Are you sure you want to submit the form?`,
                    confirmActionButtonText: `Yes, submit!`,
                    skipButtonText: 'No',
                    allowSkip: true,
                    iconName: 'alert',
                    onConfirm: async () => {
                        setIsApiCalling(true)
                        handleFormSubmitAPI(data);
                    },
                    onSkip: () => {
                        dispatch(hideAlert());
                    },
                }) as any,
            );
        } catch (error: any) {
            CommonToastModel('error', error.message, 5000);
        }
    };


    const handleFormSubmitAPI = async (data: FormData) => {
        try {
            const mailData: I_DailyInvoiceMailUpdate = {
                dlr_code: userDetailsData.default_dlr_code,
                UserId: userDetailsData.userId,
                mail_id_old: mailChangeNote?.AccountMailId ?? '',
                mail_id_new: data.mail_id,
            }
            const response: I_DailyInvoiceMailUpdateResponse = await mailInvoiceUpdate.execute(mailData);
            if (response.ValidUserYN === 'Y') {
                dispatch(hideAlert());
                handleCancel();
                CommonToastModel('success', response.Msg, 5000);
                setTimeout(() => {
                    onSubmit(true);
                }, 5800);
            } else {
                dispatch(hideAlert());
                CommonToastModel('error', response.Msg, 5000);
            }
        } catch (error: any) {
            CommonToastModel('error', error.message, 5000);
        } finally {
            setIsApiCalling(false);
        }
    }

    const handleCancel = () => {
        reset();
        onCancel();
    };

    return (
        <Modal
            visible={visible}
            transparent={true}
            animationType="slide"
            onRequestClose={onCancel}
            statusBarTranslucent={true}>
            <View style={styles.modalOverlay}>
                <View
                    style={[
                        styles.modalContainer,
                        {
                            marginBottom:
                                (Platform.OS === 'ios' && isKeyboardVisible) ||
                                    (Platform.OS === 'android' &&
                                        typeof ANDROID_VERSION === 'number' &&
                                        ANDROID_VERSION >= 35 &&
                                        isKeyboardVisible)
                                    ? keyboardHeight
                                    : 0,
                        },
                    ]}
                >
                    <Text style={styles.modalTitle}>
                        Daily Invoice Mail{' '}
                    </Text>
                    {mailChangeNote && mailChangeNote.AccountMailId &&
                        <>
                            <Text style={styles.currentEmailId}>Your current email id is: <Text style={{ color: Colors.color_dark_gray }}>{mailChangeNote && mailChangeNote.AccountMailId ? mailChangeNote.AccountMailId : ''}</Text></Text>
                            <View style={{ marginVertical: 13 }}>
                                <Text style={styles.currentEmailIdChangeTitle}>Do you want to change your email id?</Text>
                                <View style={styles.checkboxItem}>
                                    <View style={{ width: '50%' }}>
                                        <BouncyCheckbox
                                            fillColor={Colors.primary_shades_bg_5}
                                            unFillColor={Colors.primary_tints_bg_10}
                                            text="Yes"
                                            textStyle={{
                                                fontSize: 12,
                                                fontFamily: Fonts.PoppinsMedium,
                                                color: Colors.textColor,
                                                lineHeight: 18,
                                                textDecorationLine: 'none',
                                            }}
                                            isChecked={isChangeEmailId.yes}
                                            onPress={isChecked => { setIsChangeEmailId({ yes: isChecked, no: false }) }}
                                        />
                                    </View>
                                    <View style={{ width: '50%' }}>
                                        <BouncyCheckbox
                                            fillColor={Colors.primary_shades_bg_5}
                                            unFillColor={Colors.primary_tints_bg_10}
                                            text="No"
                                            textStyle={{
                                                fontSize: 12,
                                                fontFamily: Fonts.PoppinsMedium,
                                                color: Colors.textColor,
                                                lineHeight: 18,
                                                textDecorationLine: 'none',
                                            }}
                                            isChecked={isChangeEmailId.no}
                                            onPress={isChecked => { setIsChangeEmailId({ no: isChecked, yes: false }) }}
                                        />
                                    </View>

                                </View>
                            </View>
                        </>
                    }
                    {(mailChangeNote && mailChangeNote.AccountMailId && mailChangeNote.AccountMailId === '') || isChangeEmailId.yes && (
                        <>
                            <Controller
                                control={control}
                                name="mail_id"
                                render={({ field: { onChange, onBlur, value } }) => (
                                    <View>
                                        <CustomInputField
                                            label="New Email ID"
                                            requiredStar={true}
                                            placeholder="Enter new email Id."
                                            value={value}
                                            onChangeText={onChange}
                                            multiline={false}
                                            isFloatingLabel={false}
                                            error={errors.mail_id?.message}
                                            autoCorrect={false}
                                            autoComplete="email"
                                            spellCheck={false}
                                            keyboardType="email-address"
                                            isNotAllowPaste={true}
                                        />
                                    </View>
                                )}
                            />
                            <Controller
                                control={control}
                                name="confirm_mail_id"
                                render={({ field: { onChange, onBlur, value } }) => (
                                    <View>
                                        <CustomInputField
                                            label="Confirm Email ID"
                                            requiredStar={true}
                                            placeholder="Enter confirm email id."
                                            value={value}
                                            onChangeText={onChange}
                                            multiline={false}
                                            isFloatingLabel={false}
                                            error={errors.confirm_mail_id?.message}
                                            autoCorrect={false}
                                            autoComplete="email"
                                            spellCheck={false}
                                            keyboardType="email-address"
                                            isNotAllowPaste={true}
                                        />
                                    </View>
                                )}
                            />
                        </>
                    )}


                    {mailChangeNote && mailChangeNote.MailChangeNote &&
                        <Text style={styles.modalSubtitle}>Note*: {mailChangeNote.MailChangeNote}</Text>
                    }
                    <View style={styles.modalButtonContainer}>
                        <CustomButton
                            title="Exit"
                            onPress={handleCancel}
                            paddingVertical={8}
                            paddingHorizontal={16}
                            fontSize={12}
                            radius={8}
                            type="Stroked"
                            bgColor={Colors.primary_shades_bg_5}
                            isAPICall={false}
                            disabled={isApiCalling}
                        />
                        <CustomButton
                            title="Submit"
                            onPress={isChangeEmailId.yes ? handleSubmit(handleFormSubmit) : () => handleFormSubmit({ mail_id: mailChangeNote && mailChangeNote.AccountMailId ? mailChangeNote.AccountMailId : '', confirm_mail_id: '' })}
                            paddingVertical={8}
                            paddingHorizontal={16}
                            fontSize={12}
                            disabled={isApiCalling}
                            radius={8}
                            type="Flat"
                            bgColor={Colors.primary_shades_bg_5}
                            useGradient={true}
                            gradientColors={[
                                Colors.primary_shades_bg_2,
                                Colors.primary_shades_bg_5,
                            ]}
                            isAPICall={isApiCalling}
                        />
                    </View>
                </View>
            </View>
            <CustomToastUI />
        </Modal>
    );
};

const styles = StyleSheet.create({
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    checkboxItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 0,
        backgroundColor: Colors.full_white,
        padding: 8,
        borderRadius: 6,
        borderWidth: 1,
        borderColor: Colors.primary_tints_bg_10,
        marginTop: 2,
    },
    modalContainer: {
        backgroundColor: 'white',
        borderRadius: 12,
        padding: 16,
        width: '95%',
        maxWidth: '95%',
    },
    modalTitle: {
        fontSize: 16,
        color: Colors.primary_shades_bg_5,
        marginBottom: 6,
        fontFamily: Fonts.PoppinsSemiBold,
    },
    modalSubtitle: {
        fontSize: 10,
        color: Colors.color_Soft_red,
        marginBottom: 20,
        marginTop: 0,
        fontFamily: Fonts.RobotoMedium,
    },
    remarksInput: {
        borderWidth: 1,
        borderColor: '#E0E0E0',
        borderRadius: 8,
        padding: 10,
        fontSize: 13,
        minHeight: 80,
        marginBottom: 14,
    },
    modalButtonContainer: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        gap: 10,
    },
    modalTitleRequired: {
        color: Colors.RedColor,
    },
    currentEmailId: {
        fontSize: 14,
        color: Colors.textColor,
        marginBottom: 5,
        fontFamily: Fonts.RobotoMedium,
    },
    currentEmailIdChangeTitle: {
        fontFamily: Fonts.PoppinsMedium,
        color: Colors.primary_shades_bg_5,
        fontSize: 12,
    }
});

export default EmailSenderForModel;
