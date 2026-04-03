import { StyleSheet, View } from "react-native";
import CustomPageHeader from "../../../components/Header/CustomPageHeader";
import { Colors, Fonts } from "../../../theme/theme";
import CustomFilters from "../../../components/CustomFilters";
import { setFilter, toggleFilter } from "../../../store/reducers/filterSlice";
import CustomShimmerEffect from "../../../components/CustomShimmerEffect";
import DisplaySchemeShimmer from "../components/DisplaySchemeShimmer";
import CustomFlatList from "../../../components/CustomFlatList";
import { useFocusEffect } from "@react-navigation/native";
import { useCallback, useState } from "react";
import { COMMON_APP_ROUTE_NAME } from "../../../routes/CommonAppRoutes";
import { CommonToastModel } from "../../../utils/ToastMessageModel";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../../store";
import { AuthRepository } from "../../../../infrastructure/repositories/AuthRepository/AuthRepository";
import { SchemeListRepository } from "../../../../infrastructure/repositories/Schemes/SchemeListRepository";
import { GetUserDetailsUseCase } from "../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase";
import { FlexMonitoringDealerFlexListUseCase } from "../../../../domain/useCases/Schemes/FlexMonitoringDealerFlexList.UseCase";
import { FlexMonitoringDealerFlexListDataProps } from "../../../../domain/entities/Schemes/FlexMonitoring/FlexMonitoringDealerFlexListData";
import { useSearchAndLoadMore } from "../../../hooks/useSearchAndLoadMore";
import { I_FlexMonitoringDealerFlexList_Request } from "../../../../domain/repositories/ISchemesRepository";
import FlexMonitoringDealerListCard from "../components/FlexMonitoringDealerListCard";
import AccordionHeaderShimmer from "../components/AccordionHeaderShimmer";


const FlexMonitoring = ({ navigation }: any) => {
    const dispatch = useDispatch<AppDispatch>();
    const { isOpen } = useSelector((state: RootState) => state.filter);
    const authRepository = new AuthRepository();
    const schemeRepository = new SchemeListRepository();
    const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
    const FlexMonitoringDealerListUseCase = new FlexMonitoringDealerFlexListUseCase(schemeRepository);
    const [groupedSchemes, setGroupedSchemes] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isApiCall, setIsApiCall] = useState(false);
    const { setSearchQuery, loadMoreData, hasMore, loadMore, resetLoadMore } =
        useSearchAndLoadMore(groupedSchemes, ['scheme_name'], {
            itemsPerPage: 10,
            initialPage: 1,
        });

    const fetchFlexMonitoringDealerList = async () => {
        setIsLoading(true);
        setIsApiCall(true);
        try {
            const userDetails = await getUserDetailsUseCase.execute();
            if (!userDetails) {
                setIsLoading(false);
                return;
            }
            const req: I_FlexMonitoringDealerFlexList_Request = {
                UserId: userDetails.userId,
            };
            const flexMonitoringDealerList = await FlexMonitoringDealerListUseCase.execute(req);
            const schemes = flexMonitoringDealerList.data;
            const grouped = schemes.reduce((acc: any, item: FlexMonitoringDealerFlexListDataProps) => {
                const key = item.scheme_name;
                if (!acc[key]) {
                    acc[key] = {
                        scheme_name: item.scheme_name,
                        scheme_code: item.scheme_code,
                        depot_code: item.depot_code,
                        depot_name: item.depot_name,
                        dealer_code: item.dealer_code,
                        dealer_name: item.dealer_name,
                        dlr_tel_no: item.dlr_tel_no,
                        flexes: [],
                    };
                }
                acc[key].flexes.push(item);
                return acc;
            }, {});

            setGroupedSchemes(Object.values(grouped));
        } catch (e) {
            CommonToastModel('error', 'Error fetching schemes', 3000);
        } finally {
            setIsLoading(false);
        }
    };
    const handleSearch = (value: string) => {
        setSearchQuery(value);
        resetLoadMore();
    };

    useFocusEffect(
        useCallback(() => {
            fetchFlexMonitoringDealerList();
            return () => {
                dispatch(setFilter({ isOpen: false }));
                setIsApiCall(false);
                setGroupedSchemes([]);
                resetLoadMore();
            };
        }, []),
    );

    return (
        <View style={{ flex: 1, backgroundColor: Colors.pageBackground }}>
            <CustomPageHeader
                navigation={navigation}
                headerTitle={"Dealer Flex Monitoring"}
                height={100}
            />
            <CustomFilters
                showLocalSearch={true}
                showOnlyLocalSearch={true}
                disableLocalSearch={groupedSchemes.length === 0}
                onSearch={handleSearch}
                isOpen={isOpen}
                onToggle={() => dispatch(toggleFilter())}
                title="Search Flex Monitoring List"
            />
            {isLoading ? (
                <View style={{ marginHorizontal: 10, marginTop: 10 }}>
                    <CustomShimmerEffect
                        count={8}
                        customComponent={<AccordionHeaderShimmer />}
                        height={100}
                        width="100%"
                        borderRadius={8}
                    />
                </View>
            ) : (
                <CustomFlatList
                    data={loadMoreData}
                    renderItem={({ item: scheme }) => (
                        <FlexMonitoringDealerListCard scheme={scheme} navigation={navigation} />
                    )}
                        keyExtractor={(_, index) => index.toString()}
                    contentContainerStyle={{ padding: 16 }}
                    showsVerticalScrollIndicator={false}
                    isApiCall={isApiCall}
                    showShimmer={true}
                    shimmerComponent={<DisplaySchemeShimmer />}
                    shimmerHeight={80}
                    shimmerWidth="100%"
                    shimmerBorderRadius={8}
                    shimmerCount={1}
                    onEndReached={loadMore}
                    onEndReachedThreshold={0.5}
                    hasMore={hasMore}
                />
            )}
        </View>
    );
};

export default FlexMonitoring;

const styles = StyleSheet.create({
    container: {
        padding: 16,
        paddingBottom: 50,
    },
    card: {
        padding: 10
    },
    title: {
        fontSize: 15,
        marginBottom: 6,
        fontFamily: Fonts.PoppinsSemiBold,

    },
    labelTitle: {
        fontSize: 13,
        fontFamily: Fonts.PoppinsMedium,
    },
    date: {
        fontSize: 12,
        color: "#666",
    },
});