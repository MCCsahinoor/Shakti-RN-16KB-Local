import CustomInnerPageHeader from "../../../components/Header/CustomInnerPageHeader";
import { Image, StyleSheet, Text, View } from "react-native";
import { Colors, Fonts } from "../../../theme/theme";
import { useCallback, useEffect, useState } from "react";
import { PLCGetSchemeListDataProps } from '../../../../domain/entities/Schemes/PainterLiftingConfirmation/PLCGetSchemeListData';
import CustomSwitchBox from "../../../components/AllInputs/CustomSwitchBox";
import { AuthRepository } from "../../../../infrastructure/repositories/AuthRepository/AuthRepository";
import { GetUserDetailsUseCase } from "../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase";
import { SchemeListRepository } from "../../../../infrastructure/repositories/Schemes/SchemeListRepository";
import { PLCGetPainterListUseCase } from "../../../../domain/useCases/Schemes/PLCGetPainterList.UseCase";
import moment from "moment";
import { I_PLC_Get_Painter_List_Request } from "../../../../domain/repositories/ISchemesRepository";
import { useSearchAndLoadMore } from "../../../hooks/useSearchAndLoadMore";
import { useFocusEffect } from "@react-navigation/native";
import { useDispatch } from "react-redux";
import { AppDispatch } from "../../../store";
import { setFilter } from "../../../store/reducers/filterSlice";
import CustomShimmerEffect from "../../../components/CustomShimmerEffect";
import SchemeReconcilationShimmer from "../../AccountsWithBerger/Components/SchemeReconcilation/SchemeReconcilationShimmer";
import CustomFlatList from "../../../components/CustomFlatList";
import { PLCGetPainterListDataProps } from "../../../../domain/entities/Schemes/PainterLiftingConfirmation/PLCGetPainterListData";
import { COMMON_APP_ROUTE_NAME } from "../../../routes/CommonAppRoutes";
import { CommonToastModel } from "../../../utils/ToastMessageModel";
import { TrialCouponsRepository } from "../../../../infrastructure/repositories/TrialCoupons/TrialCouponsRepository";
import { PendingCNListUseCase } from "../../../../domain/useCases/TrialCoupons/PendingCNList.UseCase";
import { I_Pending_CN_List_Requrest } from "../../../../domain/repositories/ITrialCoupons";
import { PendingCNListDataProps } from "../../../../domain/entities/TrialCoupons/PendingCN/PendingCNListData";
import CustomCards from "../../../components/CustomCards";
import { formatIndianCurrency } from "../../../utils/formatIndianCurrency";
import CustomPageHeader from "../../../components/Header/CustomPageHeader";
import LottieView from "lottie-react-native";
import LinearGradient from "react-native-linear-gradient";
import IonIcon from 'react-native-vector-icons/Ionicons';
import TotalAmountCardShimmer from "../Components/TotalAmountCardShimmer";
import PendingCNCardShimmer from "../Components/PendingCNCardShimmer";

const PendingCNList = ({ navigation, route }: any) => {
    const [isLoading, setIsLoading] = useState(true);
    const [isApiCall, setIsApiCall] = useState(false);
    const [pendingCNList, setPendingCNList] = useState<PendingCNListDataProps[]>([]);
    const [pendingCNTotalAmt, setPendingCNTotalAmt] = useState<PendingCNListDataProps[]>([]);

    const authRepository = new AuthRepository();
    const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
    const PendingCNListRepository = new TrialCouponsRepository();
    const pendingCNListUseCase = new PendingCNListUseCase(PendingCNListRepository);


    const { setSearchQuery, loadMoreData, hasMore, loadMore, resetLoadMore } =
        useSearchAndLoadMore(pendingCNList, ['painter_code', 'painter_guid'], {
            itemsPerPage: 10,
            initialPage: 1,
        });
    useFocusEffect(
        useCallback(() => {
            GetPendingCNList();
            //dispatch(setFilter({ isOpen: true }));
            return () => {
                setIsApiCall(false);
                setPendingCNList([]);
                resetLoadMore();
            };
        }, []),
    );


    const GetPendingCNList = async () => {
        try {
            setIsLoading(true);
            const userDetails = await getUserDetailsUseCase.execute();
            if (!userDetails) {
                setIsLoading(false);
                return;
            }
            const params: I_Pending_CN_List_Requrest = {
                Dlr_Code: userDetails.default_dlr_code,
            };
            const res = await pendingCNListUseCase.execute(params);
            setPendingCNList(res.data);
            setPendingCNTotalAmt(res.dataTable1);
            setIsApiCall(true);
        } catch (error: any) {
            CommonToastModel('error', error.message, 5000);
        } finally {
            setIsLoading(false);
        }
    };



    return (
        <View style={styles.mainContainer}>
            <CustomPageHeader
                navigation={navigation}
                headerTitle={'Trial Coupons Pending CN'}
                height={100}
            />

            {isLoading ? (
                <><View style={{ marginBottom: 10 }}>
                    <TotalAmountCardShimmer />
                </View>
                    {Array.from({ length: 6 }).map((_, index) => (
                        <PendingCNCardShimmer key={index} />
                    ))}
                </>
            ) : (
                <>
                    {pendingCNTotalAmt[0]?.tot_amt && (
                        <View style={styles.totalAmountContainer}>
                            <LinearGradient
                                colors={[Colors.primary_tints_bg_10, Colors.primary_tints_bg_8, Colors.primary_tints_bg_6]}
                                style={styles.gradientCard}
                            >
                                <View style={styles.totalAmountContent}>
                                    <View style={styles.totalAmountLeft}>
                                        <View style={styles.totalAmountIconContainer}>
                                            <IonIcon
                                                name="wallet"
                                                size={20}
                                                color={Colors.primary_shades_bg_2}
                                            />
                                        </View>
                                        <View style={styles.totalAmountTextContainer}>
                                            <Text style={styles.totalAmountLabel}>Total Pending Amount</Text>
                                            <Text style={styles.totalAmountValue}>
                                                ₹{formatIndianCurrency(pendingCNTotalAmt[0]?.tot_amt || 0)}
                                            </Text>
                                        </View>
                                    </View>
                                    <LottieView
                                        source={require('../../../assets/lotty/Rupee.json')}
                                        autoPlay
                                        loop
                                        style={styles.rupeeLottie}
                                    />
                                </View>
                            </LinearGradient>
                        </View>
                    )}

                    <CustomFlatList
                        data={loadMoreData}
                        renderItem={({ item }) => (
                            <View style={styles.listItemContainer}>
                                <CustomCards>
                                    <View style={styles.cardContent}>
                                        <View style={styles.cardLeftSection}>
                                            <View style={styles.iconContainer}>
                                                <IonIcon
                                                    name="calendar-outline"
                                                    size={16}
                                                    color={Colors.primary_shades_bg_2}
                                                />
                                            </View>
                                            <View style={styles.textContainer}>
                                                <Text style={styles.dateLabel}>Payment Date</Text>
                                                <Text style={styles.dateValue}>{item.payment_date}</Text>
                                            </View>
                                        </View>
                                        <View style={styles.cardRightSection}>
                                            <View style={styles.amountContainer}>
                                                <Text style={styles.amountLabel}>Amount</Text>
                                                <Text style={styles.amountValue}>
                                                    ₹{formatIndianCurrency(item.amt)}
                                                </Text>
                                            </View>
                                        </View>
                                    </View>
                                </CustomCards>
                            </View>
                        )}
                        keyExtractor={(_, index) => index.toString()}
                        contentContainerStyle={styles.listContainer}
                        showsVerticalScrollIndicator={false}
                        isApiCall={isApiCall}
                        showShimmer={true}
                        shimmerComponent={<PendingCNCardShimmer />}
                        shimmerHeight={350}
                        shimmerWidth="100%"
                        shimmerBorderRadius={8}
                        shimmerCount={1}
                        onEndReached={loadMore}
                        onEndReachedThreshold={0.5}
                        hasMore={hasMore}
                    />
                </>
            )}
        </View>
    );

};

const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: Colors.pageBackground,
    },
    listContainer: {
        paddingHorizontal: 12,
        paddingTop: 12,
        paddingBottom: 12,
    },

    // Total Amount Card Styles
    totalAmountContainer: {
        paddingHorizontal: 12,
        marginTop: 12,
        marginBottom: 6,
    },
    gradientCard: {
        borderRadius: 12,
        shadowColor: Colors.primary_shades_bg_2,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    totalAmountContent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 10,
    },
    totalAmountLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    totalAmountIconContainer: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: Colors.full_white,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
        shadowColor: Colors.primary_shades_bg_2,
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.08,
        shadowRadius: 2,
        elevation: 1,
    },
    totalAmountTextContainer: {
        flex: 1,
    },
    totalAmountLabel: {
        fontSize: 12,
        color: Colors.color_dark_gray,
        fontFamily: Fonts.PoppinsMedium,
        marginBottom: 2,
    },
    totalAmountValue: {
        fontSize: 20,
        fontWeight: '700',
        color: Colors.primary_shades_bg_2,
        fontFamily: Fonts.PoppinsBold,
    },
    rupeeLottie: {
        width: 55,
        height: 55,
    },
    listItemContainer: {
        marginBottom: 8,
    },
    cardContent: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 12,
        minHeight: 60,
    },
    cardLeftSection: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    iconContainer: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: Colors.primary_tints_bg_10,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 10,
    },
    textContainer: {
        flex: 1,
    },
    dateLabel: {
        fontSize: 11,
        color: Colors.color_dark_gray,
        fontFamily: Fonts.PoppinsMedium,
        marginBottom: 1,
    },
    dateValue: {
        fontSize: 14,
        fontWeight: '600',
        color: Colors.textColor,
        fontFamily: Fonts.PoppinsSemiBold,
    },
    cardRightSection: {
        alignItems: 'flex-end',
    },
    amountContainer: {
        alignItems: 'flex-end',
    },
    amountLabel: {
        fontSize: 11,
        color: Colors.color_dark_gray,
        fontFamily: Fonts.PoppinsMedium,
        marginBottom: 1,
    },
    amountValue: {
        fontSize: 16,
        fontWeight: '700',
        color: Colors.primary_shades_bg_2,
        fontFamily: Fonts.PoppinsBold,
    },

    // Legacy styles (keeping for compatibility)
    cardTextContainer: {
        flex: 1,
    },
    label: {
        fontSize: 12,
        color: '#888',
        marginBottom: 4,
    },
    value: {
        fontSize: 14,
        fontWeight: '500',
        color: '#333',
    },
    amount: {
        fontSize: 14,
        fontWeight: 'bold',
        color: Colors.primary_shades_bg_2,
    },
    iconButton: {
        marginLeft: 12,
        padding: 5,
        borderRadius: 50,
        backgroundColor: '#f0f4ff',
        justifyContent: 'center',
        alignItems: 'center',
    },
    badge: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 5,
        paddingHorizontal: 10,
        borderRadius: 15,
        marginTop: 10,
    },
    badgeDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        marginRight: 5,
    },
    badgeText: {
        fontFamily: Fonts.PoppinsMedium,
        fontSize: 12,
    },
    badgeContainer: {
        alignItems: 'center',
    },
});

export default PendingCNList;
