import React, { useState } from 'react';
import { View, Text, TextInput, FlatList, TouchableOpacity, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import { Button, Card } from 'react-native-paper'; // or your preferred UI lib
import CustomInnerPageHeader from '../../../components/Header/CustomInnerPageHeader';
import CustomInputField from '../../../components/AllInputs/CustomInputField';
import { Colors, Fonts } from '../../../theme/theme';
import CustomButton from '../../../components/AllInputs/CustomButtons';
import CustomCards from '../../../components/CustomCards';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import IonIcon from 'react-native-vector-icons/Ionicons';
import moment from 'moment';
import { formatIndianCurrency } from '../../../utils/formatIndianCurrency';
import CustomFlatList from '../../../components/CustomFlatList';
import { AuthRepository } from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import { EValRepository } from '../../../../infrastructure/repositories/E-Val/EValRepository';
import { GetUserDetailsUseCase } from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import { GetSchemeListVrUseCase } from '../../../../domain/useCases/E-Val/TokenEncashment/GetSchemeListVr.UseCase';
import { I_Get_Scheme_List_Vr_Request, I_Validate_OTP_Vr_Request } from '../../../../domain/repositories/IEValRepository';
import { CommonToastModel } from '../../../utils/ToastMessageModel';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '../../../store';
import { hideAlert, showAlertWithCallbacks } from '../../../store/reducers/alertSlice';
import { ValidateOTPVrUseCase } from '../../../../domain/useCases/E-Val/TokenEncashment/ValidateOTPVr.UseCase';
import CustomPageHeader from '../../../components/Header/CustomPageHeader';

interface PainterDetail {
    painter_name: string;
    eh_painter_mobile: string;
    e_eligible_vol: number;
    e_eligible_amount: number;
}

interface TransactionData {
    painterDetails: boolean;
    transactionDataList: any[];
}

const TokenEncashment = ({ navigation }: any) => {
    const [transactionId, setTransactionId] = useState('');
    const [data, setData] = useState<any | null>(null); ``
    const [isApiCall, setIsApiCall] = useState(false);
    const authRepo = new AuthRepository();
    const evalRepo = new EValRepository();
    const getUserDetails = new GetUserDetailsUseCase(authRepo);
    const EValSchemeUseCase = new GetSchemeListVrUseCase(evalRepo);
    const validateUseCase = new ValidateOTPVrUseCase(evalRepo);
    const [isLoading, setIsLoading] = useState(false);
    const [isSubmitLoading, setIsSubmitLoading] = useState(false);
    const dispatch = useDispatch<AppDispatch>();

    const fetchData = async () => {
        if (!transactionId || transactionId.trim() === '') {
            CommonToastModel('error', 'Transaction ID is mandatory.', 5000);
            return;
        }
        try {
            setIsLoading(true);
            const user = await getUserDetails.execute();
            if (!user) return;
            const params: I_Get_Scheme_List_Vr_Request = {
                Dlr_Code: user.default_dlr_code,
                TransId: transactionId.trim(),
            };
            const response = await EValSchemeUseCase.execute(params);
            // if (response.message) {
            //     CommonToastModel('success', response.message, 3000);
            // }
            if (response.data?.length) {
                setData({ transactionDataList: response.data, painterDetails: true });
                setIsApiCall(true);
            } else {
                setData(null);
                CommonToastModel('error', 'No records found.', 3000);
            }
        } catch (error: any) {
            CommonToastModel('error', error.message, 3000);
        } finally {
            setIsLoading(false);
        }
    };

    const submitFinal = async () => {
        try {
            setIsSubmitLoading(true);
            const user = await getUserDetails.execute();
            if (!user) return;
            if (!transactionId.trim()) {
                CommonToastModel('error', 'Transaction ID is missing', 3000);
                return;
            }
            const params: I_Validate_OTP_Vr_Request = {
                Dlr_Code: user.default_dlr_code,
                TransId: transactionId.trim(),
                otp: ''
            };
            const response = await validateUseCase.execute(params);
            if (typeof response === 'object' && response !== null) {
                if (response.validUser === 'Y') {
                    if (Number(response.noOfRecord) !== 0) {
                        CommonToastModel('success', response.message || 'submitted Successfully', 3000);
                        navigation.navigate('Home');
                    } else {
                        CommonToastModel('error', response.message || 'Record not found', 3000);
                    }
                } else {
                    CommonToastModel('error', response.message || 'User not valid', 3000);
                }
            }
        } catch (error: any) {
            CommonToastModel('error', error.message || 'Something went wrong', 3000);
        } finally {
            setIsSubmitLoading(false);
        }
    };




    const finalSubmit = async () => {
        dispatch(
            showAlertWithCallbacks({
                isVisible: true,
                headerText: 'E-Value Token Encashment',
                subHeaderText: 'Are you sure to pay this amount?',
                confirmActionButtonText: 'Yes',
                skipButtonText: 'No',
                allowSkip: true,
                iconName: 'alert',
                onConfirm: () => {
                    submitFinal();
                },
                onSkip: () => {
                    dispatch(hideAlert());
                },
            }),
        );
    };

    const renderItem = ({ item }: { item: any }) => (
        <View style={{ marginBottom: 10 }}>
            <CustomCards>
                <View style={styles.cardContent}>
                    <View style={styles.iconRow}>
                        <FontAwesome name="user" size={16} color={Colors.primary_shades_bg_2} style={styles.icon} />
                        <Text style={styles.singleLine}>
                            <Text style={styles.value}>{item.painter_name}</Text>
                        </Text>
                    </View>
                    <View style={styles.row}>
                        <View style={styles.iconRowHalf}>
                            <FontAwesome name="phone" size={16} color={Colors.primary_shades_bg_2} style={styles.icon} />
                            <Text style={styles.halfText}>
                                <Text style={styles.value}>{item.eh_painter_mobile}</Text>
                            </Text>
                        </View>
                        <View style={styles.iconRowHalfRight}>
                            {/* <IonIcon
                                name="calendar-outline"
                                size={14}
                                color={Colors.primary_shades_bg_2}
                                style={{ marginRight: 4 }}
                            /> */}
                            <Text style={{ fontSize: 13, fontFamily: Fonts.PoppinsMedium, color: Colors.primary_shades_bg_2, marginBottom: 2 }}>Volume: </Text>

                            <Text style={styles.halfTextRight}>
                                <Text style={styles.value}>{item.e_eligible_vol}</Text>
                            </Text>
                        </View>
                    </View>
                    <View style={styles.divider} />
                    <View>
                        <Text style={styles.amountText}>₹ {formatIndianCurrency(item.e_eligible_amount)}</Text>
                    </View>
                </View>
            </CustomCards>
        </View>
    );
    return (
        <View style={{ flex: 1 }}>
            <CustomPageHeader navigation={navigation} headerTitle="E-Value Token Encashment" height={100} />
            <View style={styles.inputCard}>
                <Text style={styles.label}>Transaction ID:</Text>
                <CustomInputField
                    label="Enter Transaction ID"
                    requiredStar={false}
                    value={transactionId}
                    onChangeText={setTransactionId}
                    multiline={false}
                    isFloatingLabel={false}
                />
                {data?.transactionDataList?.length > 0 ? (
                    <CustomButton
                        title={'Reset'}
                        onPress={() => {
                            setTransactionId('');
                            setData(null);
                            setIsApiCall(false);
                        }}
                        type="Raised"
                        paddingVertical={10}
                        paddingHorizontal={5}
                        fontSize={13}
                        disabled={false}
                        bgColor={Colors.primary_shades_bg_2}
                        radius={8}
                        isAPICall={isLoading}
                    />
                ) : (
                    <CustomButton
                        title={'Submit'}
                        onPress={fetchData}
                        type="Raised"
                        key={'goTo'}
                        paddingVertical={10}
                        paddingHorizontal={5}
                        fontSize={13}
                        disabled={false}
                        bgColor={Colors.primary_shades_bg_2}
                        isAPICall={isLoading}
                        radius={8}
                    />
                )}
            </View>
            {Array.isArray(data?.transactionDataList) && data.transactionDataList.length > 0 && (
                <>
                    <CustomFlatList
                        data={data.transactionDataList}
                        renderItem={renderItem}
                        keyExtractor={(_, index) => index.toString()}
                        contentContainerStyle={{ padding: 16 }}
                        isApiCall={isApiCall}
                        hasMore={false}
                        showsVerticalScrollIndicator={false}
                    />
                    <CustomButton
                        title={'Submit'}
                        onPress={finalSubmit}
                        type={'Flat'}
                        paddingVertical={10}
                        paddingHorizontal={5}
                        fontSize={13}
                        disabled={false}
                        bgColor={Colors.primary_shades_bg_2}
                        isAPICall={isSubmitLoading}
                        radius={0}
                        useGradient={true}
                        gradientColors={[
                            Colors.primary_shades_bg_3,
                            Colors.primary_shades_bg_5,
                        ]}
                        iconName="send-o"
                        iconFamily="FontAwesome"
                        iconPosition="left"
                    />
                </>
            )}
        </View>
    );
};

export default TokenEncashment;

const styles = StyleSheet.create({
    header: {
        fontSize: 20,
        fontWeight: 'bold',
        marginVertical: 12,
        textAlign: 'center',
    },
    inputCard: {
        marginBottom: 16,
        padding: 12,
        backgroundColor: Colors.pageBackground,
        elevation: 2,
    },
    container: {
        flex: 1,
        backgroundColor: Colors.pageBackground,
    },
    card: {
        marginBottom: 12,
    },
    cardContent: {
        padding: 10,
    },
    iconRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 6,
    },
    iconRowHalf: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    iconRowHalfRight: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-end',
        flex: 1,
    },
    icon: {
        marginRight: 6,
    },
    singleLine: {
        fontSize: 14,
        color: '#222',
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 10,
    },
    halfText: {
        fontSize: 14,
        color: '#222',
    },
    halfTextRight: {
        fontSize: 14,
        color: '#222',
        textAlign: 'right',
    },
    label: {
        fontWeight: 'bold',
        color: Colors.primary_shades_bg_6,
        fontFamily: Fonts.PoppinsMedium
    },
    divider: {
        height: 1,
        backgroundColor: '#ccc',
        marginBottom: 10,
    },
    amountText: {
        fontSize: 16,
        color: Colors.GreenColor,
        textAlign: 'center',
        fontFamily: Fonts.PoppinsMedium
    },
    value: {
        fontSize: 12,
        fontFamily: Fonts.PoppinsMedium,
        color: Colors.color_dark_gray,
    },
});
