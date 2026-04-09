import React, { useCallback, useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { useDispatch, useSelector } from "react-redux";
import { Colors, Fonts } from "../../../theme/theme";
import CustomInnerPageHeader from "../../../components/Header/CustomInnerPageHeader";
import CustomFlatList from "../../../components/CustomFlatList";
import CustomButton from "../../../components/AllInputs/CustomButtons";
import { setFilter } from "../../../store/reducers/filterSlice";
import { hideAlert, showAlertWithCallbacks } from "../../../store/reducers/alertSlice";
import { AppDispatch, RootState } from "../../../store";
import { CommonToastModel } from "../../../utils/ToastMessageModel";
import { AuthRepository } from "../../../../infrastructure/repositories/AuthRepository/AuthRepository";
import { SchemeListRepository } from "../../../../infrastructure/repositories/Schemes/SchemeListRepository";
import { GetUserDetailsUseCase } from "../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase";
import { FlexMonitoringDealerFlexDtlsUseCase } from "../../../../domain/useCases/Schemes/FlexMonitoringDealerFlexDtls.UseCase";
import { SubmitFlexMonitoringFlexConfirmationUseCase } from "../../../../domain/useCases/Schemes/SubmitFlexMonitoringFlexConfirmation.UseCase";
import { I_FlexMonitoringDealerFlexDtls_Request } from "../../../../domain/repositories/ISchemesRepository";
import FlexMonitoringDealerData from "../components/FlexMonitoringDealerData";
import FlexMonitoringFlexDataCard from "../components/FlexMonitoringFlexDataCard";
import FlexMonitoringDealerDataShimmer from "../components/FlexMonitoringDealerDataShimmer";
import FlexMonitoringFlexDataCardShimmer from "../components/FlexMonitoringFlexDataCardShimmer";
import { useSearchAndLoadMore } from "../../../hooks/useSearchAndLoadMore";

const FlexMonitoringDtls = ({ navigation, route }: any) => {
    const { depotCode, schemeCode, flexCode } = route.params || {};
    const dispatch = useDispatch<AppDispatch>();
    const { isOpen } = useSelector((state: RootState) => state.filter);
    const authRepository = new AuthRepository();
    const schemeRepository = new SchemeListRepository();
    const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
    const flexMonitoringDealerDtlsUseCase = new FlexMonitoringDealerFlexDtlsUseCase(schemeRepository);
    const submitFlexMonitoringFlexConfirmationUseCase = new SubmitFlexMonitoringFlexConfirmationUseCase(schemeRepository);
    const [flexData, setFlexData] = useState<any[]>([]);
    const [dealerData, setDealerData] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isApiCall, setIsApiCall] = useState(false);

    const { loadMoreData, hasMore, loadMore } = useSearchAndLoadMore(
        flexData,
        ["latitude"],
        {
            itemsPerPage: 10,
            initialPage: 1,
        }
    );

    const fetchFlexMonitoringDealerDtls = async () => {
        setIsLoading(true);
        try {
            const userDetails = await getUserDetailsUseCase.execute();
            if (!userDetails) return;
            const req: I_FlexMonitoringDealerFlexDtls_Request = {
                DepotCode: depotCode,
                SchemeCode: schemeCode,
                FlexCode: flexCode,
            };
            const response = await flexMonitoringDealerDtlsUseCase.execute(req);
            setDealerData(response?.dealerData || []);
            setFlexData(response?.flexData || []);
        } catch {
            CommonToastModel("error", "Error fetching flex monitoring details", 3000);
        } finally {
            setIsLoading(false);
        }
    };

    const onSubmitFlexConfirmation = (confirmYn: "Y" | "N") => {
        dispatch(
            showAlertWithCallbacks({
                isVisible: true,
                headerText:
                    confirmYn === "Y"
                        ? "Confirm Flex Monitoring"
                        : "Reject Flex Monitoring",
                subHeaderText: confirmYn === "Y"
                    ? "Are you sure you want to confirm this flex monitoring?"
                    : "Are you sure you want to reject this flex monitoring?",
                confirmActionButtonText: "Yes",
                skipButtonText: "No",
                allowSkip: true,
                iconName: "alert",
                onConfirm: async () => {
                    dispatch(hideAlert());
                    setIsApiCall(true);
                    try {
                        const req = {
                            DepotCode: depotCode,
                            SchemeCode: schemeCode,
                            FlexCode: flexCode,
                            ConfirmYn: confirmYn,
                        };
                        const response =
                            await submitFlexMonitoringFlexConfirmationUseCase.execute(req);

                        CommonToastModel(
                            "success",
                            response?.Msg || "Action completed successfully",
                            3000
                        );
                        navigation.goBack();
                    } catch {
                        CommonToastModel("error", "Action failed", 3000);
                    } finally {
                        setIsApiCall(false);
                    }
                },
                onSkip: () => dispatch(hideAlert()),
            }) as any,
        );
    };

    useFocusEffect(
        useCallback(() => {
            fetchFlexMonitoringDealerDtls();
            return () => {
                dispatch(setFilter({ isOpen: false }));
                setFlexData([]);
                setDealerData([]);
            };
        }, [])
    );

    return (
        <View style={{ flex: 1, backgroundColor: Colors.pageBackground }}>
            <CustomInnerPageHeader
                navigation={navigation}
                headerTitle="Flex Monitoring Details"
                height={100}
            />
            {isLoading ? (
                <>
                    <View style={{ padding: 8 }}>
                        <FlexMonitoringDealerDataShimmer count={1} />
                    </View>

                    <View style={{ paddingHorizontal: 16 }}>
                        <FlexMonitoringFlexDataCardShimmer count={3} />
                    </View>
                </>
            ) : (
                <>
                    <View style={{ padding: 8 }}>
                        <FlexMonitoringDealerData data={dealerData} />
                    </View>
                    <CustomFlatList
                        data={loadMoreData}
                        renderItem={({ item }) => (
                            <FlexMonitoringFlexDataCard item={item} />
                        )}
                        contentContainerStyle={{ padding: 16 }}
                        showsVerticalScrollIndicator={false}
                        onEndReached={loadMore}
                        onEndReachedThreshold={0.5}
                        hasMore={hasMore}
                    />
                    {dealerData[0]?.status === "PROGRESSING" && (
                        <View style={styles.actionButtonsContainer}>
                            <View style={styles.actionButtonWrapper}>
                                <CustomButton
                                    title="Confirm"
                                    onPress={() => onSubmitFlexConfirmation('Y')}
                                    type="Flat"
                                    paddingVertical={8}
                                    paddingHorizontal={5}
                                    fontSize={12}
                                    disabled={false}
                                    isAPICall={isApiCall}
                                    radius={0}
                                    bgColor={Colors.GreenColor}
                                    useGradient={true}
                                    gradientColors={[Colors.GreenColor, Colors.color_dark_green]}
                                />

                            </View>
                            <View style={styles.actionButtonWrapper}>
                                <CustomButton
                                    title="Reject"
                                    onPress={() => onSubmitFlexConfirmation('N')}
                                    type="Flat"
                                    paddingVertical={8}
                                    paddingHorizontal={5}
                                    fontSize={12}
                                    disabled={false}
                                    isAPICall={false}
                                    radius={0}
                                    bgColor={Colors.RedColor}
                                    useGradient={true}
                                    gradientColors={[Colors.RedColor, Colors.color_dark_red]}
                                />

                            </View>
                        </View>
                    )}
                </>
            )}
        </View>
    );
};

export default FlexMonitoringDtls;

const styles = StyleSheet.create({
    actionButtonsContainer: {
        flexDirection: "row",
        gap: 5,
        overflow: "hidden",
    },
    actionButtonWrapper: {
        flex: 1,
    },
});
