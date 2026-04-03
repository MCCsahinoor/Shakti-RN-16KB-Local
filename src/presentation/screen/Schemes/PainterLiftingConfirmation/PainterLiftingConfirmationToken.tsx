import React, { useCallback, useEffect, useState } from "react";
import {
    View,
    StyleSheet,
    FlatList,
    ActivityIndicator,
    Text,
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import CustomInnerPageHeader from "../../../components/Header/CustomInnerPageHeader";
import PLCGetProductListItem from "../components/PLCGetProductListItem";
import { Colors, Fonts } from "../../../theme/theme";
import { AuthRepository } from "../../../../infrastructure/repositories/AuthRepository/AuthRepository";
import { SchemeListRepository } from "../../../../infrastructure/repositories/Schemes/SchemeListRepository";
import { GetUserDetailsUseCase } from "../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase";
import { I_PLC_Get_Schm_Prod_List_Request } from "../../../../domain/repositories/ISchemesRepository";
import { CommonToastModel } from "../../../utils/ToastMessageModel";
import { PLCGetPntrProdListData } from "../../../../domain/entities/Schemes/PainterLiftingConfirmation/PLCGetPntrProdListData";
import { PLCGetSchmProdListUseCase } from "../../../../domain/useCases/Schemes/PLCGetSchmProdList.UseCase";
import PainterLiftingConfirmationSchemeProductTable from "../components/PainterLiftingConfirmationSchemeProductTable";
import GrossMarginReconciliationShimmer from "../../ReconciliationSuite/Components/GrossMarginReconciliation/GrossMarginReconciliationShimmer";
import PainterLiftingConfirmationTableShimmer from "../components/PainterLiftingConfirmationTableShimmer";
import { useSearchAndLoadMore } from "../../../hooks/useSearchAndLoadMore";
import CustomFlatList from "../../../components/CustomFlatList";

const PainterLiftingConfirmationToken = ({ navigation, route }: any) => {
    const painterInfo: any = route?.params?.painterInfo;
    const schemeInfo: any = route?.params?.schemeInfo;
    const prodCode = route?.params?.selectedProductCode;
    const productName = route?.params?.selectedProductName;
    const [isLoading, setIsLoading] = useState(true);
    const [isApiCall, setIsApiCall] = useState(false);
    const [schmProductData, setSchmProductData] = useState<PLCGetPntrProdListData[]>([]);
    const authRepository = new AuthRepository();
    const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
    const schemeRepository = new SchemeListRepository();
    const getSchmProdListUseCase = new PLCGetSchmProdListUseCase(schemeRepository);
    const { setSearchQuery, loadMoreData, hasMore, loadMore, resetLoadMore } =
        useSearchAndLoadMore(schmProductData, ['painter_code', 'painter_guid'], {
            itemsPerPage: 10,
            initialPage: 1,
        });


    useFocusEffect(
        useCallback(() => {
            setIsApiCall(false);
            fetchschmProductList();
            return () => setSchmProductData([]);
        }, [])
    );

    const fetchschmProductList = async () => {
        setIsLoading(true);
        try {
            const userDetails = await getUserDetailsUseCase.execute();
            if (!userDetails) return;
            const schemeId = schemeInfo?.sch_scheme_id;
            const painterGuid = painterInfo?.painter_guid;
            if (!schemeId && !painterGuid && !prodCode) {
                CommonToastModel("error", "Invalid scheme or painter details", 3000);
                return;
            }
            setIsApiCall(true);
            const params: I_PLC_Get_Schm_Prod_List_Request = {
                schemeId: schemeId,
                selectDlr: userDetails.default_dlr_code,
                pntrGuid: painterGuid,
                prodCode: prodCode
            };
            const res = await getSchmProdListUseCase.execute(params);
            setSchmProductData(res.pntrProductData || []);
        } catch (error: any) {
            CommonToastModel('error', error.message, 5000);
        } finally {
            setIsLoading(false);
            setIsApiCall(false);
        }
    };

    useEffect(() => {
        console.log("productName......", productName);

    }, [productName])

    return (
        <View style={styles.mainContainer}>
            <CustomInnerPageHeader
                navigation={navigation}
                headerTitle="Painter Lifting Confirmation"
                height={100}
            />
            <View style={styles.listContainer}>
                <PLCGetProductListItem
                    schemeInfo={schemeInfo}
                    painterInfo={painterInfo}
                    onPress={() => { }}
                    isIconVisible={false}
                />
            </View>
            <View style={{ paddingHorizontal: 10 }}>
                <View style={styles.trackingHeader}>
                    <View style={styles.trackingHeaderContent}>
                        <Text style={styles.trackingTitle}>Product:</Text>
                        <Text style={{
                            fontSize: 16,
                            fontFamily: Fonts.PoppinsSemiBold,
                            color: Colors.primary_shades_bg_1,
                            marginLeft: 4,
                        }}> {productName} </Text>

                    </View>
                </View>
            </View>
            {isLoading ? (
                <PainterLiftingConfirmationTableShimmer />
            ) : (
                <CustomFlatList
                    data={schmProductData}
                    keyExtractor={(_: any, index: { toString: () => any; }) => index.toString()}
                    renderItem={({ item }: any) => (
                        <PainterLiftingConfirmationSchemeProductTable
                            productList={[item]}
                        />
                    )}
                    contentContainerStyle={styles.listContainer}
                    showsVerticalScrollIndicator={false}
                    isApiCall={!isLoading && !isApiCall}
                    showShimmer={true}
                    shimmerComponent={<PainterLiftingConfirmationTableShimmer />}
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
        paddingBottom: 10,
    },
    loaderContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    listContent: {
        padding: 10,
    },
    trackingHeader: {
        backgroundColor: Colors.primary_tints_bg_10,
        borderRadius: 8,
        marginBottom: 4,
        borderLeftWidth: 4,
        borderRightWidth: 4,
        borderLeftColor: Colors.primary_shades_bg_3,
        borderRightColor: Colors.primary_shades_bg_3,

    },
    trackingHeaderContent: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 8,
    },
    trackingTitle: {
        fontSize: 16,
        fontFamily: Fonts.PoppinsSemiBold,
        color: Colors.primary_shades_bg_5,
        marginLeft: 4,
    },
});

export default PainterLiftingConfirmationToken;
