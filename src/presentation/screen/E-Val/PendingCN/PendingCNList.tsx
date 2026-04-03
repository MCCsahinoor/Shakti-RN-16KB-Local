import React, { useCallback, useState } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { useFocusEffect } from '@react-navigation/native';
import moment from 'moment';

import { Colors, Fonts } from '../../../theme/theme';
import { RootState, AppDispatch } from '../../../store';
import { setFilter } from '../../../store/reducers/filterSlice';

import CustomFlatList from '../../../components/CustomFlatList';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import CustomCards from '../../../components/CustomCards';
import SchemeReconcilationShimmer from '../../AccountsWithBerger/Components/SchemeReconcilation/SchemeReconcilationShimmer';
import CustomInnerPageHeader from '../../../components/Header/CustomInnerPageHeader';

import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

import { AuthRepository } from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import { EValRepository } from '../../../../infrastructure/repositories/E-Val/EValRepository';
import { GetUserDetailsUseCase } from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import { CNDetailsUseCase } from '../../../../domain/useCases/E-Val/E-Value_CN/CNDetails.UseCase';
import { I_CN_Details_Request, I_Pending_CN_List_Request } from '../../../../domain/repositories/IEValRepository';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import { CommonToastModel } from '../../../utils/ToastMessageModel';
import { formatIndianCurrency } from '../../../utils/formatIndianCurrency';
import IonIcon from 'react-native-vector-icons/Ionicons';
import { PendingCNListVrUseCase } from '../../../../domain/useCases/E-Val/PendingCN/PendingCNListVr.UseCase';
import CustomPageHeader from '../../../components/Header/CustomPageHeader';

interface PainterPaymentData {
    painter_name: string;
    painter_mobile: string;
    amt: number;
    payment_date: string;
}

const PendingCNList = ({ navigation, route }: any) => {
    const dispatch = useDispatch<AppDispatch>();
    const authRepo = new AuthRepository();
    const evalRepo = new EValRepository();
    const getUserDetails = new GetUserDetailsUseCase(authRepo);
    const pendingCNUseCase = new PendingCNListVrUseCase(evalRepo);
    const [isApiCall, setIsApiCall] = useState(false);
    const [data, setData] = useState<PainterPaymentData[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    const fetchData = async () => {
        try {
            setIsLoading(true);
            const user = await getUserDetails.execute();
            if (!user) return;
            const params: I_Pending_CN_List_Request = {
                Dlr_Code: user.default_dlr_code,
            };
            const response = await pendingCNUseCase.execute(params);
            setData(response.data || []);
            setIsApiCall(true);
        } catch (error: any) {
            CommonToastModel('error', error.message, 5000);
        } finally {
            setIsLoading(false);
        }
    };

    useFocusEffect(
        useCallback(() => {
            dispatch(setFilter({ isOpen: true }));
            fetchData();
            return () => {
                setIsApiCall(false);
                setData([]);
            };
        }, [])
    );

    const renderItem = ({ item }: { item: PainterPaymentData }) => (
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
                                <Text style={styles.value}>{item.painter_mobile}</Text>
                            </Text>
                        </View>
                        <View style={styles.iconRowHalfRight}>
                            <IonIcon
                                name="calendar-outline"
                                size={14}
                                color={Colors.primary_shades_bg_2}
                                style={{ marginRight: 4 }}
                            />
                            <Text style={styles.halfTextRight}>
                                <Text style={styles.value}>{moment(item.payment_date).format('DD/MM/YYYY')}</Text>
                            </Text>
                        </View>
                    </View>
                    <View style={styles.divider} />
                    <View style={styles.amountRow}>
                        <Text style={styles.amountText}>₹ {formatIndianCurrency(item.amt)}</Text>
                    </View>
                </View>
            </CustomCards>
        </View>
    );

    return (
        <View style={styles.container}>
            <CustomPageHeader navigation={navigation} headerTitle="E-Value CN" height={100} />
            {isLoading ? (
                <View style={{ marginHorizontal: 14, marginTop: 10 }}>
                    <CustomShimmerEffect
                        count={10}
                        height={100}
                        width="100%"
                        borderRadius={5}
                    />
                </View>
            ) : (
                <CustomFlatList
                    data={data}
                    renderItem={renderItem}
                    keyExtractor={(_, index) => index.toString()}
                    contentContainerStyle={{ padding: 16 }}
                    isApiCall={isApiCall}
                    hasMore={false}
                    showsVerticalScrollIndicator={false}
                />
            )}
        </View>
    );
};

const styles = StyleSheet.create({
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
    amountRow: {
        // flexDirection: 'row',
        // //justifyContent: 'space-between',
        // alignItems: 'center',
    },
    amountText: {
        fontSize: 16,
        //fontWeight: 'bold',
        color: Colors.GreenColor,
        textAlign: 'center',
        fontFamily: Fonts.PoppinsMedium

    },
    value: {
        fontSize: 12,
        fontFamily: Fonts.PoppinsMedium,
        color: Colors.color_dark_gray,

    },
    premiumDatePillSolid: {
        borderRadius: 22,
        backgroundColor: Colors.primary_tints_bg_10,
        paddingVertical: 10,
        paddingHorizontal: 10,
        marginHorizontal: 16,
        marginTop: 12,
        marginBottom: 6,
        shadowColor: Colors.primary_shades_bg_5,
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.08,
        shadowRadius: 3,
        elevation: 1,
        alignSelf: 'center',
    },
    horizontalDateRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    dateIcon: {
        marginRight: 4,
        marginLeft: 1,
    },
    verticalDividerSolid: {
        width: 1,
        height: 18,
        backgroundColor: Colors.primary_shades_bg_5,
        opacity: 0.18,
        marginHorizontal: 10,
        borderRadius: 1,
    },
    dateLabelSolid: {
        fontSize: 11,
        color: Colors.primary_shades_bg_5,
        fontFamily: Fonts.PoppinsMedium,
        opacity: 0.85,
        marginRight: 1,
        lineHeight: 20,
    },
    dateValueSolid: {
        fontSize: 11,
        color: Colors.primary_shades_bg_5,
        fontFamily: Fonts.PoppinsSemiBold,
        marginRight: 2,
        marginLeft: 1,
        letterSpacing: 0.1,
        lineHeight: 20,
    },
});

export default PendingCNList;
