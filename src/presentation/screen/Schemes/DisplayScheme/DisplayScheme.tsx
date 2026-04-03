import React, { useCallback, useEffect, useState } from "react";
import { View, Text, StyleSheet, ScrollView, Pressable } from "react-native";
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { useFocusEffect } from "@react-navigation/native";
import IonIcon from 'react-native-vector-icons/Ionicons';
import { AppDispatch, RootState } from "../../../store";
import { AuthRepository } from "../../../../infrastructure/repositories/AuthRepository/AuthRepository";
import { SchemeListRepository } from "../../../../infrastructure/repositories/Schemes/SchemeListRepository";
import { GetUserDetailsUseCase } from "../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase";
import { GetDisplaySchemeListUseCase } from "../../../../domain/useCases/Schemes/DisplayScheme.UseCase";
import { DisplaySchemeListDataProps } from "../../../../domain/entities/Schemes/DisplayScheme/DisplaySchemeListData";
import { useSearchAndLoadMore } from "../../../hooks/useSearchAndLoadMore";
import { I_Display_Scheme_List_Request } from "../../../../domain/repositories/ISchemesRepository";
import { CommonToastModel } from "../../../utils/ToastMessageModel";
import { COMMON_APP_ROUTE_NAME } from "../../../routes/CommonAppRoutes";
import { setFilter, toggleFilter } from "../../../store/reducers/filterSlice";
import { Colors, Fonts } from "../../../theme/theme";
import CustomPageHeader from "../../../components/Header/CustomPageHeader";
import CustomFilters from "../../../components/CustomFilters";
import CustomShimmerEffect from "../../../components/CustomShimmerEffect";
import CustomFlatList from "../../../components/CustomFlatList";
import CustomCards from "../../../components/CustomCards";
import DisplaySchemeShimmer from "../components/DisplaySchemeShimmer";

const DisplayScheme = ({ navigation }: any) => {
    const dispatch = useDispatch<AppDispatch>();
    const { isOpen } = useSelector((state: RootState) => state.filter);
    const authRepository = new AuthRepository();
    const schemeRepository = new SchemeListRepository();
    const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
    const SchemeListUseCase = new GetDisplaySchemeListUseCase(schemeRepository);
    const [schemeList, setSchemeList] = useState<DisplaySchemeListDataProps[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isApiCall, setIsApiCall] = useState(false);
    const { setSearchQuery, loadMoreData, hasMore, loadMore, resetLoadMore } =
        useSearchAndLoadMore(schemeList, ['ds_name'], {
            itemsPerPage: 10,
            initialPage: 1,
        });

    const fetchSchemes = async () => {
        setIsLoading(true);
        setIsApiCall(true);
        try {
            const user = await getUserDetailsUseCase.execute();
            if (!user?.default_dlr_code) throw new Error("Invalid user");
            const req: I_Display_Scheme_List_Request = {
                dealer_code: user.default_dlr_code,
            };
            const schemeDocsList = await SchemeListUseCase.execute(req);
            const schemes = schemeDocsList.data;
            setSchemeList(schemes);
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
    const handleItemPress = () => {
        navigation.push('MainStack', {
            screen: COMMON_APP_ROUTE_NAME.DisplayContent,
            // params: {
            //     scheme,
            // },
        });
    };


    useFocusEffect(
        useCallback(() => {
            fetchSchemes();
            return () => {
                dispatch(setFilter({ isOpen: false }));
                setIsApiCall(false);
                setSchemeList([]);
                resetLoadMore();
            };
        }, []),
    );

    return (
        <View style={{ flex: 1, backgroundColor: Colors.pageBackground }}>
            <CustomPageHeader
                navigation={navigation}
                headerTitle={"List of Scheme"}
                height={100}
            />
            <CustomFilters
                showLocalSearch={true}
                showOnlyLocalSearch={true}
                disableLocalSearch={schemeList.length === 0}
                onSearch={handleSearch}
                isOpen={isOpen}
                onToggle={() => dispatch(toggleFilter())}
                title="Search Order List"
            />
            {isLoading ? (
                <View style={{ marginHorizontal: 10, marginTop: 10 }}>
                    <CustomShimmerEffect
                        count={8}
                        customComponent={<DisplaySchemeShimmer />}
                        height={100}
                        width="100%"
                        borderRadius={8}
                    />
                </View>
            ) : (
                <CustomFlatList
                    data={loadMoreData}
                    renderItem={({ item: scheme }) => (
                        <View style={{}} key={scheme.ds_id}>
                            <CustomCards>
                                <View style={styles.card}>
                                    <View style={{
                                        flexDirection: 'row',
                                        justifyContent: 'space-between'
                                    }}>
                                        <Text style={styles.title}>{scheme.ds_name}</Text>
                                        <Pressable onPress={() => handleItemPress()}>
                                            <IonIcon name="chevron-forward-circle-outline" size={20} />
                                        </Pressable>
                                    </View>
                                    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                                            <Text style={styles.labelTitle}>From: </Text>
                                            <Text style={styles.date}>{scheme.ds_from_date}</Text>
                                        </View>
                                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                                            <Text style={styles.labelTitle}>To: </Text>
                                            <Text style={styles.date}>{scheme.ds_to_date}</Text>
                                        </View>
                                    </View>
                                </View>
                            </CustomCards>
                        </View>
                    )}
                    keyExtractor={item => item.ds_id.toString()}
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

export default DisplayScheme;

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
