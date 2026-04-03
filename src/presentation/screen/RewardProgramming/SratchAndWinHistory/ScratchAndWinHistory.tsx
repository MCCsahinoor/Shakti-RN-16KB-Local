import CustomInnerPageHeader from "../../../components/Header/CustomInnerPageHeader";
import { Image, StyleSheet, Text, View } from "react-native";
import { Colors } from "../../../theme/theme";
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
import { PLCGetPainterListDataProps } from "../../../../domain/entities/Schemes/PainterLiftingConfirmation/PLCGetPainterListData";
import { COMMON_APP_ROUTE_NAME } from "../../../routes/CommonAppRoutes";
import { CommonToastModel } from "../../../utils/ToastMessageModel";
import CustomPageHeader from "../../../components/Header/CustomPageHeader";
import { GetDealerScratchcardGetConsumedData } from "../../../../domain/entities/RewardProgramming/ScratchAndWinHistory/GetDealerScratchcardGetConsumedData";
import { GetDealerScratchcardGetConsumedUseCase } from "../../../../domain/useCases/RewardProgramming/ScratchAndWinHistory/GetDealerScratchcardGetConsumed.UseCase";
import { ScratchAndWinRepository } from "../../../../infrastructure/repositories/RewardProgramming/ScratchAndWin/ScratchAndWinRepository";
import { I_Get_Dealer_Scratch_card_Get_Consumed_Request } from "../../../../domain/repositories/IRewardProgrammingRepository";
import CustomFilters, { IFilterItem } from "../../../components/CustomFilters";
import CustomDateRangePicker from "../../../components/AllInputs/CustomDateRangePicker";
import CustomButton from "../../../components/AllInputs/CustomButtons";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../../store";
import { toggleFilter } from "../../../store/reducers/filterSlice";
import LinearGradient from "react-native-linear-gradient";
import QualifiedCardsShimmer from "../Components/QualifiedCardsShimmer ";
import NoDataFound from "../../../components/NoDataFound";
import ScratchHistoryShimer from "../Components/ScratchHistoryShimer";
import { styles } from "../styles";

const ScratchAndWinHistory = ({ navigation, route }: any) => {
    const [selectedType, setSelectedType] = useState('PENDING');
    const [isLoading, setIsLoading] = useState(true);
    const [isApiCall, setIsApiCall] = useState(false);
    const [fromDate, setFromDate] = useState(moment().format('DD-MM-YYYY'));
    const [toDate, setToDate] = useState(moment().format('DD-MM-YYYY'));
    const [dateRangeVisible, setDateRangeVisible] = useState(false);
    const [scratchedData, setScratchedData] = useState<any[]>([]);
    const { isOpen } = useSelector((state: RootState) => state.filter);
    const dispatch = useDispatch<AppDispatch>();
    const authRepository = new AuthRepository();
    const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
    const scratchedDataRepository = new ScratchAndWinRepository();
    const scratchedDataUseCase = new GetDealerScratchcardGetConsumedUseCase(scratchedDataRepository);

    useFocusEffect(
        useCallback(() => {
            GetScratchedData();
            //dispatch(setFilter({ isOpen: true }));
            setFromDate(moment().format('DD-MM-YYYY'));
            setToDate(moment().format('DD-MM-YYYY'));
            return () => {
                setFromDate(moment().format('DD-MM-YYYY'));
                setToDate(moment().format('DD-MM-YYYY'));
                setIsApiCall(false);
                setScratchedData([]);
                setSelectedType('PENDING');
            };
        }, []),
    );

    const handleSearch = async () => {
        setIsLoading(true);
        await GetScratchedData();
        setIsLoading(false);
    };
    const onSelectDateRange = (from: string, to: string) => {
        setFromDate(from);
        setToDate(to);
    };
    const handleReset = () => {
        setFromDate(moment().format('DD-MM-YYYY'));
        setToDate(moment().format('DD-MM-YYYY'));
    };

    const GetScratchedData = async () => {
        try {
            setIsLoading(true);
            const userDetails = await getUserDetailsUseCase.execute();
            if (!userDetails) {
                setIsLoading(false);
                return;
            }
            const params: I_Get_Dealer_Scratch_card_Get_Consumed_Request = {
                FDate: fromDate,
                TDate: toDate,
            };
            const res = await scratchedDataUseCase.execute(params);
            console.log("res......", res);

            setScratchedData(res?.data || []);
            setIsApiCall(true);
        } catch (error: any) {
            CommonToastModel('error', error.message, 5000);
        } finally {
            setIsLoading(false);
        }
    };

    const filterItems: IFilterItem[] = [
        {
            id: 'dateRange',
            width: 'full',
            component: (
                <CustomDateRangePicker
                    label="Date Range"
                    selectedFromDate={fromDate}
                    selectedToDate={toDate}
                    onSelectDateRange={onSelectDateRange}
                    isVisible={dateRangeVisible}
                    setIsVisible={setDateRangeVisible}
                    required={true}
                    defaultDateGap={7}
                />
            ),
        },
    ];

    const actionButtons = (
        <>
            <CustomButton
                title="Reset"
                onPress={handleReset}
                paddingVertical={8}
                paddingHorizontal={24}
                fontSize={14}
                disabled={isLoading}
                isAPICall={false}
                radius={8}
                type="Stroked"
                bgColor={Colors.primary_shades_bg_5}
                iconName="refresh"
                iconFamily="FontAwesome"
            />
            <CustomButton
                title="Search"
                onPress={handleSearch}
                paddingVertical={8}
                paddingHorizontal={24}
                fontSize={14}
                disabled={isLoading}
                isAPICall={false}
                radius={8}
                type="Flat"
                bgColor={Colors.primary_shades_bg_5}
                iconName="search"
                iconFamily="FontAwesome"
                useGradient={true}
                gradientColors={[
                    Colors.primary_shades_bg_2,
                    Colors.primary_shades_bg_5,
                ]}
            />
        </>
    );

    useEffect(() => {
        console.log("scratchedData", scratchedData);
    }, [scratchedData])



    return (
        <View style={styles.mainContainer}>
            <CustomPageHeader
                navigation={navigation}
                headerTitle={'Scratch And Win History'}
                height={100}
            />
            <CustomFilters
                filterItems={filterItems}
                actionButtons={actionButtons}
                showLocalSearch={false}
                isOpen={isOpen}
                onToggle={() => dispatch(toggleFilter())}
                title="Search Filters"
            />
            {isLoading ? (
                <ScratchHistoryShimer />
            ) : scratchedData.length === 0 && isApiCall ? (
                <NoDataFound isApiCall={true} />
            ) : (
                <View style={styles.cardsContainer}>
                    {scratchedData.map((item, index) => (
                        <View key={item.eh_hdr_id?.toString() || index.toString()} style={styles.cardWrapper}>
                            <LinearGradient
                                colors={[Colors.primary_tints_bg_1, Colors.primary_shades_bg_4]}
                                style={styles.card}
                            >
                                <Image
                                    source={require('../../../assets/images/rupee-min.png')}
                                    style={styles.cardImage}
                                />
                                {item.eh_total_amount !== 0 && (
                                    <Text style={styles.cardAmount}>₹{item.eh_total_amount}</Text>
                                )}
                                <View style={styles.descBox}>
                                    <Text style={styles.descText}>{item.desc}</Text>
                                </View>
                                <Text style={styles.cardDate}>{item.Dt}</Text>
                            </LinearGradient>
                        </View>
                    ))}
                </View>
            )}


        </View>
    );
};

// const styles = StyleSheet.create({
//     mainContainer: {
//         flex: 1,
//         backgroundColor: Colors.pageBackground,
//     },
//     listContainer: {
//         paddingHorizontal: 10,
//         paddingTop: 16,
//         paddingBottom: 10
//     },
//     cardsSection: {
//         paddingHorizontal: 15,
//         marginBottom: 20,
//     },
//     cardsGrid: {
//         flexDirection: 'row',
//         flexWrap: 'wrap',
//         justifyContent: 'space-between',
//     },
//     cardsContainer: {
//         flexDirection: 'row',
//         flexWrap: 'wrap',
//         justifyContent: 'space-between',
//         paddingHorizontal: 15,
//         paddingTop: 10,
//     },

//     cardWrapper: {
//         width: '48%',
//         marginBottom: 15,
//     },

//     card: {
//         borderRadius: 12,
//         padding: 10,
//         height: 185,
//         alignItems: 'center',
//         justifyContent: 'space-between',
//     },

//     cardImage: {
//         height: 60,
//         width: 60,
//         resizeMode: 'contain',
//         borderRadius: 8,
//         marginTop: 5,
//     },

//     cardAmount: {
//         fontSize: 18,
//         fontWeight: '600',
//         color: Colors.full_white,
//         marginVertical: 4,
//     },

//     cardDate: {
//         fontSize: 14,
//         color: Colors.full_white,
//         marginBottom: 5,
//     },
//     cardDesc: {
//         fontSize: 14,
//         color: Colors.full_white,
//         textAlign: 'center',
//         marginVertical: 4,
//         fontWeight: '500',
//     },
//     descBox: {
//         borderWidth: 1,
//         borderColor: '#ffffff80',
//         borderRadius: 8,
//         paddingVertical: 6,
//         paddingHorizontal: 10,
//         marginVertical: 6,
//         backgroundColor: '#ffffff20',
//         width: '100%',
//     },

//     descText: {
//         color: Colors.full_white,
//         fontSize: 9,
//         textAlign: 'center',
//         lineHeight: 12,
//     },


// });

export default ScratchAndWinHistory;
