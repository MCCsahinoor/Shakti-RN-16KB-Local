import React, { useCallback, useEffect, useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { useFocusEffect } from "@react-navigation/native";

import CreditStatusCard from "./Component/CreditStatusCard";
import { AppDispatch, RootState } from "../../../store";
import { AuthRepository } from "../../../../infrastructure/repositories/AuthRepository/AuthRepository";
import { GetUserDetailsUseCase } from "../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase";
import { CreditStatusRepository } from "../../../../infrastructure/repositories/CreditStatus/CreditStatusRepository";
import { GetSchemeListUseCase } from "../../../../domain/useCases/CreditStatus/SchemeList.UseCase";
import { SchemeListDataProps } from "../../../../domain/entities/CreditStatus/SchemeListData";
import { useSearchAndLoadMore } from "../../../hooks/useSearchAndLoadMore";
import { I_Scheme_List_Request } from "../../../../domain/repositories/ICreditStatusRepository";
import { CommonToastModel } from "../../../utils/ToastMessageModel";
import { setFilter, toggleFilter } from "../../../store/reducers/filterSlice";
import { Colors, Fonts } from "../../../theme/theme";
import CustomPageHeader from "../../../components/Header/CustomPageHeader";
import CustomFilters from "../../../components/CustomFilters";
import CustomShimmerEffect from "../../../components/CustomShimmerEffect";
import CustomFlatList from "../../../components/CustomFlatList";
import CreditStatusCardShimmer from "./Component/CreditStatusCardShimmer";

const CreditStatus = ({ navigation }: any) => {
    const dispatch = useDispatch<AppDispatch>();
    const { isOpen } = useSelector((state: RootState) => state.filter);
    const authRepository = new AuthRepository();
    const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
    const schemeListRepository = new CreditStatusRepository();
    const SchemeListUseCase = new GetSchemeListUseCase(schemeListRepository);
    const [schemeList, setSchemeList] = useState<SchemeListDataProps[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isApiCall, setIsApiCall] = useState(false);
    const { setSearchQuery, loadMoreData, hasMore, loadMore, resetLoadMore } =
        useSearchAndLoadMore(schemeList, ['dealer_code', 'dealer_name'], {
            itemsPerPage: 10,
            initialPage: 1,
        });
    const fetchSchemesList = async () => {
        setIsLoading(true);
        setIsApiCall(true);
        try {
            const user = await getUserDetailsUseCase.execute();
            if (!user?.default_dlr_code) throw new Error("Invalid user");
            const req: I_Scheme_List_Request = {
                Dlr_Code: user.default_dlr_code,
            };
            const schemeList = await SchemeListUseCase.execute(req);
            const schemes = schemeList.data;
            setSchemeList(schemes);
        } catch (e) {
            CommonToastModel('error', 'Error fetching schemes', 5000);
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
            fetchSchemesList();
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
                headerTitle={"Credit Status"}
                height={100}
            />
            <CustomFilters
                showLocalSearch={true}
                showOnlyLocalSearch={true}
                disableLocalSearch={schemeList.length === 0}
                onSearch={handleSearch}
                isOpen={isOpen}
                onToggle={() => dispatch(toggleFilter())}
                title="Search Credit Status"
            />
            {isLoading ? (
                <View style={{ marginHorizontal: 14, marginTop: 10 }}>
                    <CreditStatusCardShimmer />
                    <CreditStatusCardShimmer />
                    <CreditStatusCardShimmer />
                    <CreditStatusCardShimmer />
                </View>
            ) : (
                <CustomFlatList
                    data={loadMoreData}
                    renderItem={({ item: scheme }) => (
                        <View key={scheme.dealer_code}>
                            <CreditStatusCard
                                key={scheme.dealer_code}
                                dealerName={scheme.dealer_name}
                                creditLimit={scheme.cr}
                                outstanding={scheme.os}
                                dealerCode={scheme.dealer_code}
                                navigation={navigation}
                                scheme={scheme}
                            />
                        </View>
                    )}
                    keyExtractor={item => item.dealer_code.toString()}
                    contentContainerStyle={{ padding: 16 }}
                    showsVerticalScrollIndicator={false}
                    isApiCall={isApiCall}
                    showShimmer={true}
                    shimmerComponent={
                        <CreditStatusCardShimmer />
                    }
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

export default CreditStatus;

const styles = StyleSheet.create({
    container: {
        padding: 16,
        paddingBottom: 50,
    },
    card: {
        padding: 10
    },
    title: {
        fontSize: 13,
        marginBottom: 6,
        fontFamily: Fonts.PoppinsSemiBold,
    },
    labelTitle: {
        fontSize: 11,
        fontFamily: Fonts.PoppinsMedium,
    },
    date: {
        fontSize: 12,
        color: "#666",
    },
});
