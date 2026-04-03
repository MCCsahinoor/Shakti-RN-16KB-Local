import CustomInnerPageHeader from "../../../components/Header/CustomInnerPageHeader";
import { StyleSheet, View } from "react-native";
import { Colors } from "../../../theme/theme";
import { useCallback, useEffect, useState } from "react";
import { PLCGetSchemeListDataProps } from '../../../../domain/entities/Schemes/PainterLiftingConfirmation/PLCGetSchemeListData';
import PLCGetSchemeListItem from "../components/PLCGetSchemeListItem";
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
import PLCGetPainterListItem from "../components/PLCGetPainterListItem";
import { PLCGetPainterListDataProps } from "../../../../domain/entities/Schemes/PainterLiftingConfirmation/PLCGetPainterListData";
import { COMMON_APP_ROUTE_NAME } from "../../../routes/CommonAppRoutes";
import { CommonToastModel } from "../../../utils/ToastMessageModel";
import PLCGetPainterListItemShimmer from "../components/PLCGetPainterListItemShimmer";

const PainterLiftingCofirmationPainter = ({ navigation, route }: any) => {
    const selectedScheme: PLCGetSchemeListDataProps = route?.params?.pLCGetSchemeList;
    const [selectedType, setSelectedType] = useState('PENDING');
    const [isLoading, setIsLoading] = useState(true);
    const [isApiCall, setIsApiCall] = useState(false);
    const [pLCGetPainterList, setPLCGetPainterList] = useState<PLCGetPainterListDataProps[]>([]);

    const authRepository = new AuthRepository();
    const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
    const schemeRepository = new SchemeListRepository();
    const pLCGetSchemeListUseCase = new PLCGetPainterListUseCase(schemeRepository);

    const { setSearchQuery, loadMoreData, hasMore, loadMore, resetLoadMore } =
        useSearchAndLoadMore(pLCGetPainterList, ['painter_code', 'painter_guid'], {
            itemsPerPage: 10,
            initialPage: 1,
        });
    useFocusEffect(
        useCallback(() => {
            GetPLCGetPainterList('PENDING');
            //dispatch(setFilter({ isOpen: true }));
            return () => {
                setIsApiCall(false);
                setPLCGetPainterList([]);
                resetLoadMore();
                setSelectedType('PENDING');
            };
        }, []),
    );

    const handleSearch = (value: string) => {
        setSearchQuery(value);
        resetLoadMore();
    };

    const GetPLCGetPainterList = async (type: string) => {
        try {
            setIsLoading(true);
            const userDetails = await getUserDetailsUseCase.execute();
            if (!userDetails) {
                setIsLoading(false);
                return;
            }

            const schemeId = selectedScheme?.sch_scheme_id;
            if (!schemeId || isNaN(Number(schemeId))) {
                console.warn('Invalid scheme ID');
                setIsLoading(false);
                return;
            }
            setIsApiCall(true);
            const params: I_PLC_Get_Painter_List_Request = {
                schemeId: String(schemeId),
                selectDlr: userDetails.default_dlr_code,
                status: type
            };

            const res = await pLCGetSchemeListUseCase.execute(params);
            setPLCGetPainterList(res.data);

        } catch (error: any) {
            CommonToastModel('error', error.message, 5000);
        } finally {
            setIsLoading(false);
            setIsApiCall(false);
        }
    };

    const handleItemPress = (item: any) => {
        navigation.navigate('MainStack', {
            screen: COMMON_APP_ROUTE_NAME.PainterLiftingCofirmationProduct,
            params: {
                selectedScheme: selectedScheme,
                selectedPainter: item,
            },
        });
    };

    return (
        <View style={styles.mainContainer}>
            <CustomInnerPageHeader
                navigation={navigation}
                headerTitle={'Painter Lifting Confirmation'}
                height={100}
            />

            <View style={styles.listContainer}>
                <PLCGetSchemeListItem
                    item={selectedScheme}
                    onPress={() => { }}
                    isIconVisible={false}
                />
            </View>

            <View style={{ paddingHorizontal: 16 }}>
                <CustomSwitchBox
                    defaultTrue={false}
                    onPress={(value: string) => {
                        setIsLoading(true);
                        setSelectedType(value);
                        GetPLCGetPainterList(value);
                    }}
                    boxheight={40}
                    fontSize={13}
                    disabled={false}
                    options={[
                        { title: 'PENDING', value: 'PENDING' },
                        { title: 'APPROVED', value: 'APPROVED' },
                        { title: 'REJECTED', value: 'REJECTED' },
                    ]}
                    selectedValue={selectedType}
                />
            </View>
            {isLoading ? (
                <View style={{ marginHorizontal: 14, marginTop: 10 }}>
                    <CustomShimmerEffect
                        count={8}
                        customComponent={<PLCGetPainterListItemShimmer />}
                        height={350}
                        width="100%"
                        borderRadius={8}
                    />
                </View>
            ) : (
                <CustomFlatList
                    data={loadMoreData}
                    renderItem={({ item }) => (
                        <PLCGetPainterListItem
                            item={item}
                            onPress={handleItemPress}
                            isIconVisible={true}
                        />
                    )}
                    keyExtractor={item => item.painter_guid}
                    contentContainerStyle={styles.listContainer}
                    showsVerticalScrollIndicator={false}
                    isApiCall={!isLoading && !isApiCall}
                    showShimmer={true}
                    shimmerComponent={<SchemeReconcilationShimmer />}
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
    );
};

const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: Colors.pageBackground,
    },
    listContainer: {
        paddingHorizontal: 10,
        paddingTop: 16,
        paddingBottom: 10
    },
});

export default PainterLiftingCofirmationPainter;
