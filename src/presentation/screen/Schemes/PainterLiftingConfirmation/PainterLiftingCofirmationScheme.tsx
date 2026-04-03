import { useCallback, useState } from "react";
import CustomMonthYearPicker from "../../../components/AllInputs/CustomMonthYearPicker";
import CustomFilters, { IFilterItem } from "../../../components/CustomFilters";
import CustomPageHeader from "../../../components/Header/CustomPageHeader";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../../store";
import { setFilter, toggleFilter } from "../../../store/reducers/filterSlice";
import CustomSwitchBox from "../../../components/AllInputs/CustomSwitchBox";
import { AuthRepository } from "../../../../infrastructure/repositories/AuthRepository/AuthRepository";
import { SchemeListRepository } from "../../../../infrastructure/repositories/Schemes/SchemeListRepository";
import { GetUserDetailsUseCase } from "../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase";
import { useSearchAndLoadMore } from "../../../hooks/useSearchAndLoadMore";
import { I_PLC_Get_Scheme_List_Request } from "../../../../domain/repositories/ISchemesRepository";
import moment from "moment";
import { PLCGetSchemeListUseCase } from "../../../../domain/useCases/Schemes/PLCGetSchemeList.UseCase";
import { PLCGetSchemeListDataProps } from "../../../../domain/entities/Schemes/PainterLiftingConfirmation/PLCGetSchemeListData";
import { useFocusEffect } from "@react-navigation/native";
import { StyleSheet, View } from "react-native";
import { Colors } from "../../../theme/theme";
import CustomShimmerEffect from "../../../components/CustomShimmerEffect";
import CustomFlatList from "../../../components/CustomFlatList";
import PLCGetSchemeListItem from "../components/PLCGetSchemeListItem";
import SchemeReconcilationShimmer from "../../AccountsWithBerger/Components/SchemeReconcilation/SchemeReconcilationShimmer";
import { COMMON_APP_ROUTE_NAME } from "../../../routes/CommonAppRoutes";
import PLCGetSchemeListItemShimmer from "../components/PLCGetSchemeListItemShimmer";

const PainterLiftingCofirmationScheme = ({ navigation }: any) => {

    const dispatch = useDispatch<AppDispatch>();
    const { isOpen } = useSelector((state: RootState) => state.filter);
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [selectedType, setSelectedType] = useState('start');
    const [isLoading, setIsLoading] = useState(true);
    const authRepository = new AuthRepository();
    const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
    const schemeRepository = new SchemeListRepository();
    const pLCGetSchemeListUseCase = new PLCGetSchemeListUseCase(schemeRepository);
    const [pLCGetSchemeList, setpPLCGetSchemeList] = useState<PLCGetSchemeListDataProps[]>([]);
    const [isApiCall, setIsApiCall] = useState(false);
    const { setSearchQuery, loadMoreData, hasMore, loadMore, resetLoadMore } =
        useSearchAndLoadMore(pLCGetSchemeList, ['sch_scheme_name', 'sch_scheme_code'], {
            itemsPerPage: 10,
            initialPage: 1,
        });
    useFocusEffect(
        useCallback(() => {
            GetPLCGetSchemeList('start');
            dispatch(setFilter({ isOpen: true }));
            return () => {
                setIsApiCall(false);
                setpPLCGetSchemeList([]);
                resetLoadMore();
                //setSelectedDate(new Date());
            };
        }, [selectedDate]),
    );

    const handleSearch = (value: string) => {
        setSearchQuery(value);
        resetLoadMore();
    };

    const GetPLCGetSchemeList = async (type: string) => {
        try {
            setIsLoading(true);
            const userDetails = await getUserDetailsUseCase.execute();
            if (!userDetails) {
                setIsLoading(false);
                return;
            }
            setIsApiCall(true);
            const params: I_PLC_Get_Scheme_List_Request = {
                Yr: moment(selectedDate).format('YYYY'),
                Mnth: moment(selectedDate).format('MM'),
                StartEnd: type.toLowerCase(),
                selectDlr: userDetails.default_dlr_code,
            };
            const PLCGetSchemeListData = await pLCGetSchemeListUseCase.execute(params);
            const pLCGetSchemeListData = PLCGetSchemeListData.data;
            setpPLCGetSchemeList(pLCGetSchemeListData);
        } catch (error) {
            console.log(error);
        } finally {
            setIsLoading(false);
            setIsApiCall(false);
        }
    };

    const filterItems: IFilterItem[] = [
        {
            id: 'status',
            width: 'half',
            component: (
                <CustomSwitchBox
                    defaultTrue={false}
                    onPress={(value: string) => {
                        setIsLoading(true);
                        setSelectedType(value);
                        GetPLCGetSchemeList(value);
                    }}
                    boxheight={40}
                    fontSize={13}
                    disabled={false}
                    options={[
                        { title: 'START', value: 'start' },
                        { title: 'END', value: 'end' },
                    ]}
                    selectedValue={selectedType}
                />
            ),
        },

        {
            id: 'monthYear',
            width: 'half',
            component: (
                <CustomMonthYearPicker
                    value={selectedDate}
                    onChange={(date) => {
                        setIsLoading(true);
                        setSelectedDate(date);
                    }}
                    minimumDate={new Date(2001, 0)}
                    maximumDate={new Date(2030, 11)}
                    placeholder="Select Month & Year"
                    requiredStar={true}
                />
            ),
        },
    ];
    const handleItemPress = (item: PLCGetSchemeListDataProps) => {
        navigation.navigate('MainStack', {
            screen: COMMON_APP_ROUTE_NAME.PainterLiftingCofirmationPainter,
            params: {
                pLCGetSchemeList: item,
            },
        });
    };


    return (
        <>
            <View style={styles.mainContainer}>
                <CustomPageHeader
                    navigation={navigation}
                    headerTitle={'Painter Lifting Cofirmation'}
                    height={100}
                />
                <CustomFilters
                    filterItems={filterItems}
                    showLocalSearch={false}
                    onSearch={handleSearch}
                    isOpen={isOpen}
                    onToggle={() => dispatch(toggleFilter())}
                    title="Search Filters"
                />
                {isLoading ? (
                    <View style={{ marginHorizontal: 14, marginTop: 10 }}>
                        <CustomShimmerEffect
                            count={8}
                            customComponent={<PLCGetSchemeListItemShimmer />}
                            height={350}
                            width="100%"
                            borderRadius={8}
                        />
                    </View>
                ) : (
                    <CustomFlatList
                        data={loadMoreData}
                        renderItem={({ item }) => (
                            <PLCGetSchemeListItem
                                item={item}
                                onPress={handleItemPress}
                                isIconVisible={true}
                            />
                        )}
                        keyExtractor={item => item.sch_scheme_code}
                        contentContainerStyle={styles.listContainer}
                        showsVerticalScrollIndicator={false}
                        isApiCall={!isLoading && !isApiCall}
                        showShimmer={true}
                        shimmerComponent={<PLCGetSchemeListItemShimmer />}
                        shimmerHeight={350}
                        shimmerWidth="100%"
                        shimmerBorderRadius={8}
                        shimmerCount={1}
                        onEndReached={loadMore}
                        onEndReachedThreshold={0.5}
                        hasMore={hasMore}
                    />
                )}
            </View>
        </>

    );
};
const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: Colors.pageBackground,
    },
    listContainer: {
        padding: 16,
    },
});

export default PainterLiftingCofirmationScheme;

