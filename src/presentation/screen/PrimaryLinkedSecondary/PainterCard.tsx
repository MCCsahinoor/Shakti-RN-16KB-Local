import {
    View,
    Text,
    Pressable,
    StyleSheet,
} from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome5';
import CustomCards from '../../components/CustomCards';
import { Colors, Fonts } from '../../theme/theme';
import CustomButton from '../../components/AllInputs/CustomButtons';
import { useState } from 'react';
import OtpBox from './OtpBox';
import { CommonToastModel } from '../../utils/ToastMessageModel';
import { AppDispatch } from '../../store';
import { useDispatch } from 'react-redux';
import { hideAlert, showAlertWithCallbacks } from '../../store/reducers/alertSlice';
import { PrimaryLinkedSecondaryRepo } from '../../../infrastructure/repositories/PrimaryLinkedSecondary/PrimaryLinkedSecondary.repository';
import { SchemeValidateOTPUseCase } from '../../../domain/useCases/PrimaryLinkedSecondary/SchemeValidateOTP.useCase';
import { I_SearchPaintsScheme_Res, I_ValidateOTPSchemes, I_ValidateOTPSchemes_Response } from '../../../domain/repositories/IPrimaryLinkedSecondaryRepository';

const SchemeValidateOTPUC = new SchemeValidateOTPUseCase(new PrimaryLinkedSecondaryRepo())

const PainterCard = ({
    painter,
    navigation,
    onClose,
    dlrCode,
    onSuccess,
}: {
    painter: I_SearchPaintsScheme_Res;
    navigation: any;
    onClose?: () => void;
    dlrCode: string;
    onSuccess: () => void;
}) => {

    const [sixDigitOtp, setSixDigitOtp] = useState('')
    const dispatch = useDispatch<AppDispatch>();
    const [isLoading, setIsLoading] = useState(false)

    const confirmAction = () => {
        if (sixDigitOtp.length == 6) {
            dispatch(
                showAlertWithCallbacks({
                  isVisible: true,
                  headerText: 'Validate OTP',
                  subHeaderText: 'Are you sure you want to validate OTP?',
                  confirmActionButtonText: 'Yes, Validate!',
                  skipButtonText: 'No',
                  allowSkip: true,
                  iconName: 'info',
                  onConfirm: () => {
                    validateOTP(sixDigitOtp);
                  },
                  onSkip: () => {
                    dispatch(hideAlert());
                  },
                }) as any,
              );
        } else {
            CommonToastModel('error', 'Please enter 6 digit OTP', 3000);
        }
    };

    const handleClose = () => {
        if (onClose) {
            onClose();
        }
    };

    const validateOTP = async (value: string) => {  
        try {
            const data: I_ValidateOTPSchemes = {
                dealer_code: dlrCode,
                painter_guid: painter.painter_guid,
                redeem_otp: value
            };
            setIsLoading(true)
            const res: I_ValidateOTPSchemes_Response = await SchemeValidateOTPUC.execute(data); 
            if (res && res.status_code === 1) {
                CommonToastModel('success', res.Column1, 3000);
                onSuccess();
                handleClose();
                
            } else {
                CommonToastModel('error', res.Column1, 3000); 
            }
        } catch (error: any) {
            CommonToastModel('error', error.message, 3000);
        } finally {
            setIsLoading(false)
            setSixDigitOtp('')
        }
    }

    return (
        <CustomCards>
            <View style={styles.profileCard}>
                <View style={styles.profileHeader}>
                    <View style={styles.profileAvatar}>
                        <FontAwesome name="user" size={20} color={Colors.full_white} />
                    </View>
                    <View style={styles.profileInfo}>
                        <Text style={styles.profileName}>{painter.painter_name}</Text>
                        <View
                            style={{
                                flexDirection: 'row',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                            }}>

                            <Text style={styles.profileCode}>
                                <FontAwesome
                                    name="ticket-alt"
                                    size={16}
                                    color={Colors.color_gray}
                                    style={{ marginLeft: 5 }}
                                />
                                <Text> {painter.painter_code}</Text>
                            </Text>
                        </View>
                    </View>
                    <Pressable
                        onPress={handleClose}
                        style={{
                            position: 'absolute',
                            top: -10,
                            right: -10,
                            width: 25,
                            height: 25,
                            borderRadius: 15,
                            backgroundColor: Colors.RedColor + 30,
                            justifyContent: 'center',
                            alignItems: 'center',
                            zIndex: 1,
                        }}>
                        <FontAwesome name="times" size={14} color={Colors.RedColor + 90} />
                    </Pressable>
                </View>

                <View style={{ marginHorizontal: 0 }}> 
                    <OtpBox
                        length={6}
                        value={sixDigitOtp}
                        onChange={setSixDigitOtp}
                        selectionColor={Colors.primary_shades_bg_5}
                    />
                    <View style={{ flex: 1, marginTop: 15 }}>
                        <CustomButton
                            title={'Verify OTP'}
                            onPress={() => confirmAction()}
                            isAPICall={isLoading}
                            type={'Flat'}
                            key={'validate'}
                            paddingVertical={10}
                            paddingHorizontal={5}
                            fontSize={13}
                            disabled={isLoading}
                            bgColor={Colors.primary_shades_bg_5}
                            radius={8}
                            useGradient={true}
                            gradientColors={[
                                Colors.primary_shades_bg_2,
                                Colors.primary_shades_bg_5,
                            ]}
                        />
                    </View>
                </View>
            </View>
        </CustomCards>
    );
};

export default PainterCard;

const styles = StyleSheet.create({

    profileCard: {
        padding: 10,
    },
    profileName: {
        fontSize: 15,
        fontFamily: Fonts.PoppinsBold,
        color: Colors.color_black,
        textTransform: 'capitalize',
    },
    profileCode: {
        fontSize: 14,
        fontFamily: Fonts.PoppinsMedium,
        color: Colors.color_gray,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        alignContent: 'center',
    },
    profileInfo: {
        flex: 1,
    },
    profileHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
        paddingBottom: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    profileAvatar: {
        width: 50,
        height: 50,
        borderRadius: 30,
        backgroundColor: Colors.primary_shades_bg_2,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15,
    },
})
