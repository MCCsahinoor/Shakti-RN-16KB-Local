import React, { useEffect, useState } from 'react';
import { Modal, View, Text, StyleSheet, Platform, Keyboard } from 'react-native';
import { Colors, Fonts } from '../../../theme/theme';
import CustomToastUI from '../../../components/CustomToastUI';
import LottieView from 'lottie-react-native';
import CustomButton from '../../../components/AllInputs/CustomButtons';
import { COMMON_APP_ROUTE_NAME } from '../../../routes/CommonAppRoutes';

const ANDROID_VERSION = Platform.Version;

interface FeedbackModelProps {
    visible: boolean;
    onCancel: () => void;
    navigation: any;
}

const FeedbackModel: React.FC<FeedbackModelProps> = ({
    visible,
    onCancel,
    navigation,
}) => {

    const [keyboardHeight, setKeyboardHeight] = useState(0);
    const [isKeyboardVisible, setIsKeyboardVisible] = useState(false);



    useEffect(() => {
        if (!visible) return;

        const showEvent = Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow';
        const hideEvent = Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide';

        const keyboardShowListener = Keyboard.addListener(showEvent, e => {
            const newHeight = e.endCoordinates.height;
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



    const handleOkay = () => {
        onCancel();
        navigation.replace('MainStack', {
            screen: COMMON_APP_ROUTE_NAME.DealerFeedback,
        })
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
                    <LottieView
                        autoPlay
                        style={{ width: '100%', height: 150, marginTop: -100 }}
                        source={require('../../../assets/lotty/Customer_positive_review.json')}
                    />
                    <Text style={styles.modalTitle}>Share Your Feedback</Text>
                    <Text style={styles.modalSubtitle}>We’d love to hear your thoughts. Your feedback helps us improve your experience.</Text>
                    <CustomButton
                        title="Okay"
                        onPress={handleOkay}
                        paddingVertical={8}
                        paddingHorizontal={16}
                        fontSize={12}
                        radius={8}
                        type="Flat"
                        bgColor={Colors.primary_shades_bg_5}
                        isAPICall={false}
                        disabled={false}
                    />
                </View>
            </View>
            <CustomToastUI />
        </Modal>
    );
};

const styles = StyleSheet.create({
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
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
        borderRadius: 8,
        padding: 16,
        width: '95%',
        maxWidth: '95%',
        borderWidth: 1,
        borderColor: Colors.dark_black
    },
    modalTitle: {
        fontSize: 18,
        color: Colors.primary_shades_bg_5,
        marginBottom: 6,
        fontFamily: Fonts.PoppinsSemiBold,
        textAlign: 'center',
    },
    modalSubtitle: {
        fontSize: 14,
        color: Colors.textColor,
        marginBottom: 20,
        marginTop: 0,
        fontFamily: Fonts.RobotoMedium,
        textAlign: 'center',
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

export default FeedbackModel;
