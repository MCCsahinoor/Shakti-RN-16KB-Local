import React, { useCallback, useEffect, useState } from "react";
import { View, StyleSheet, FlatList, Text, } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import CustomInnerPageHeader from "../../../components/Header/CustomInnerPageHeader";
import PLCGetProductListItem from "../components/PLCGetProductListItem";
import PainterLiftingConfirmationProductTable from "../components/PainterLiftingConfirmationProductTable";
import { Colors, Fonts } from "../../../theme/theme";
import { AuthRepository } from "../../../../infrastructure/repositories/AuthRepository/AuthRepository";
import { SchemeListRepository } from "../../../../infrastructure/repositories/Schemes/SchemeListRepository";
import { GetUserDetailsUseCase } from "../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase";
import { PLCGetPntrProdListUseCase } from "../../../../domain/useCases/Schemes/PLCGetPntrProdListUseCase";
import { I_PLC_Get_Pntr_Prod_List_Request } from "../../../../domain/repositories/ISchemesRepository";
import { CommonToastModel } from "../../../utils/ToastMessageModel";
import { PLCGetPntrProdListData } from "../../../../domain/entities/Schemes/PainterLiftingConfirmation/PLCGetPntrProdListData";
import { COMMON_APP_ROUTE_NAME } from "../../../routes/CommonAppRoutes";
import PainterLiftingConfirmationTableShimmer from "../components/PainterLiftingConfirmationTableShimmer";
import { hideAlert, showAlertWithCallbacks } from "../../../store/reducers/alertSlice";
import { PLCSubmitPntrProdUseCase } from "../../../../domain/useCases/Schemes/PLCSubmitPntrProd.UseCase";
import { useDispatch } from "react-redux";
import { AppDispatch } from "../../../store";
import { useSearchAndLoadMore } from "../../../hooks/useSearchAndLoadMore";
import CustomFlatList from "../../../components/CustomFlatList";

const PainterLiftingConfirmationProduct = ({ navigation, route }: any) => {
    const dispatch = useDispatch<AppDispatch>();
    const painterInfo: any = route?.params?.selectedPainter;
    const schemeInfo: any = route?.params?.selectedScheme;

    const [isLoading, setIsLoading] = useState(true);
    const [isApiCall, setIsApiCall] = useState(false);
    const [buttonLoading, setIsButtonLoading] = useState(false);
    const [productData, setProductData] = useState<PLCGetPntrProdListData[]>([]);

    const authRepository = new AuthRepository();
    const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
    const schemeRepository = new SchemeListRepository();
    const getPntrProdListUseCase = new PLCGetPntrProdListUseCase(schemeRepository);
    const { setSearchQuery, loadMoreData, hasMore, loadMore, resetLoadMore } =
        useSearchAndLoadMore(productData, ['painter_code', 'painter_guid'], {
            itemsPerPage: 10,
            initialPage: 1,
        });

    useFocusEffect(
        useCallback(() => {
            fetchProductList();
            return () => {
                setProductData([]);
                setIsApiCall(false);
            }
        }, [])
    );

    const fetchProductList = async () => {
        try {
            setIsLoading(true);
            const userDetails = await getUserDetailsUseCase.execute();
            if (!userDetails) return;
            const schemeId = schemeInfo?.sch_scheme_id;
            const painterGuid = painterInfo?.painter_guid;
            if (!schemeId && !painterGuid) {
                CommonToastModel("error", "Invalid scheme or painter details", 3000);
                return;
            }
            setIsApiCall(true);
            const params: I_PLC_Get_Pntr_Prod_List_Request = {
                schemeId,
                selectDlr: userDetails.default_dlr_code,
                pntrGuid: painterGuid,
            };
            const res = await getPntrProdListUseCase.execute(params);
            setProductData(res.pntrProductData || []);
        } catch (error: any) {
            CommonToastModel('error', error.message, 5000);
        } finally {
            setIsLoading(false);
            setIsApiCall(false);
        }
    };
    const submitProductData = async (item: any) => {
        setIsButtonLoading(true);
        try {
            const userDetails = await getUserDetailsUseCase.execute();
            if (!userDetails) return;
            const rejectedVol = Number(item.pending_vol) - Number(item.approved_qty);
            const payload: any = {
                schemeId: schemeInfo.sch_scheme_id,
                selectDlr: userDetails.default_dlr_code,
                pntrGuid: painterInfo.painter_guid,
                prodCode: item.ProductCode,
                totalVol: item.qualified_vol,
                reqstVol: item.pending_vol,
                approvedVol: item.approved_qty,
                rejectedVol: rejectedVol,
            };
            const submitUseCase = new PLCSubmitPntrProdUseCase(schemeRepository);
            const response = await submitUseCase.execute(payload);
            if (response?.NoOfRecord > 0) {
                CommonToastModel('success', response.Msg || 'Updated Successfully', 2000);
            } else {
                CommonToastModel('error', response.Msg || 'Something went wrong', 5000);
            }
        } catch (error: any) {
            CommonToastModel('error', error.message, 5000);
        }
        finally {
            setIsButtonLoading(false);
        }
    };

    const handleUpdateQuantity = (item: any) => {
        const approvedQty = Number(item.approved_qty ?? 0);
        const pendingQty = Number(item.pending_vol ?? 0);

        if (approvedQty > pendingQty) {
            CommonToastModel("error", "Approve qty cannot be greater than pending qty", 3000);
            item.approved_qty = String(pendingQty);
            setProductData([...productData]);
            return;
        }

        dispatch(
            showAlertWithCallbacks({
                isVisible: true,
                headerText: 'Painter Lifting Confirmation',
                subHeaderText: 'Are you sure you want to update & confirm?',
                confirmActionButtonText: 'Yes, Submit',
                skipButtonText: 'No',
                allowSkip: true,
                iconName: 'alert',
                onConfirm: () => {
                    dispatch(hideAlert());
                    submitProductData(item);
                },
                onSkip: () => {
                    dispatch(hideAlert());
                },
            }) as any,
        );
    };

    const handleItemPress = (item: any) => {
        navigation.navigate('MainStack', {
            screen: COMMON_APP_ROUTE_NAME.PainterLiftingConfirmationToken,
            params: {
                painterInfo: painterInfo,
                schemeInfo: schemeInfo,
                selectedProductCode: item.ProductCode,
                selectedProductName: item.product_name
            },
        });
    };

    useEffect(() => {
        console.log("productData", productData);
    }, [productData])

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
                        <Text style={styles.trackingTitle}>Products</Text>
                    </View>
                </View>
            </View>
            {isLoading ? (
                <PainterLiftingConfirmationTableShimmer />
            ) : (
                <CustomFlatList
                    data={productData}
                    keyExtractor={(_: any, index: { toString: () => any; }) => index.toString()}
                    renderItem={({ item }: any) => (
                        <PainterLiftingConfirmationProductTable
                            productList={[item]}
                            csat_rating={painterInfo.csat_rating}
                            onUpdateQuantity={handleUpdateQuantity}
                            onIconPress={handleItemPress}
                            buttonLoading={buttonLoading}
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
        fontWeight: '600',
        color: Colors.primary_shades_bg_5,
        fontFamily: Fonts.PoppinsSemiBold,
        marginLeft: 4,
    },
});

export default PainterLiftingConfirmationProduct;



