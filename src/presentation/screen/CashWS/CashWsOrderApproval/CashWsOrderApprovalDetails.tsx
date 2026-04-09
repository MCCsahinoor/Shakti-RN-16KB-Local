import { StyleSheet, View } from "react-native";
import { useCallback, useState } from "react";
import { useFocusEffect } from "@react-navigation/native";
import { useDispatch } from "react-redux";
import { AppDispatch } from "../../../store";
import { OrderAcceptanceRepository } from "../../../../infrastructure/repositories/OrderAcceptance/OrderAcceptanceRepository";
import {
    I_Get_Order_Details_Request,
    I_Order_Approve_Reject_Request
} from "../../../../domain/repositories/IOrderAcceptanceRepository";
import { GetOrderDetailsUseCase } from "../../../../domain/useCases/OrderAcceptance/GetOrderDetails.UseCase";
import { OrderApproveRejectUseCase } from "../../../../domain/useCases/OrderAcceptance/OrderApproveReject.UseCase";
import { CommonToastModel } from "../../../utils/ToastMessageModel";
import { useSearchAndLoadMore } from "../../../hooks/useSearchAndLoadMore";
import { showAlertWithCallbacks } from "../../../store/reducers/alertSlice";
import OrderListCardItem from "./Components/OrderListCardItem";
import CustomInnerPageHeader from "../../../components/Header/CustomInnerPageHeader";
import CustomFlatList from "../../../components/CustomFlatList";
import OrderDetailCardItem from "./Components/OrderDetailCardItem";
import CustomShimmerEffect from "../../../components/CustomShimmerEffect";
import { Colors } from "../../../theme/theme";
import { GetOrderDetailsDataProps } from "../../../../domain/entities/OrderAcceptence/GetOrderDetailsData";
import OrderDetailCardShimmer from "./Components/OrderDetailCardShimmer";

const CashWsOrderApprovalDetails = ({ navigation, route }: any) => {
    const dispatch = useDispatch<AppDispatch>();
    const { order_id, order_display_id, confirmed_on, distributor, invoice_id } = route.params || {};
    const [isLoading, setIsLoading] = useState(false);
    const [isApiCall, setIsApiCall] = useState(false);
    const [orderDetailsData, setOrderDetailsData] = useState<GetOrderDetailsDataProps[]>([]);
    const [approveStatus, setApproveStatus] = useState<string | null>(null);
    const orderAcceptanceRepository = new OrderAcceptanceRepository();
    const orderDetailsUseCase = new GetOrderDetailsUseCase(orderAcceptanceRepository);
    const orderApproveRejectUseCase = new OrderApproveRejectUseCase(orderAcceptanceRepository);
    const { loadMoreData, loadMore, hasMore, resetLoadMore } = useSearchAndLoadMore(
        orderDetailsData,
        ["sku_code", "amount", "sku_desc", "sku_mrp"],
        {
            itemsPerPage: 5,
            initialPage: 1,
        }
    );
    useFocusEffect(
        useCallback(() => {
            GetOrderDetails();
            return () => {
                setIsApiCall(false);
                resetLoadMore();
                setOrderDetailsData([]);
            };
        }, [])
    );
    const GetOrderDetails = async () => {
        try {
            setIsLoading(true);
            setIsApiCall(true);
            const params: I_Get_Order_Details_Request = {
                order_id: order_id,
            };
            const res = await orderDetailsUseCase.execute(params);
            const flag = res?.ApproveRejectFlag?.[0]?.oh_approve_status || null;
            setApproveStatus(flag);
            setOrderDetailsData(res?.lovData || []);
        } catch (error: any) {
            CommonToastModel("error", error.message, 5000);
        } finally {
            setIsLoading(false);
        }
    };

    const handleApproveReject = (flag: "approve" | "reject") => {
        dispatch(
            showAlertWithCallbacks({
                isVisible: true,
                headerText: "Order Confirmation",
                subHeaderText: `Are you sure you want to ${flag} this order?`,
                confirmActionButtonText: "Yes, Submit!",
                skipButtonText: "Close",
                iconName: "alert",
                allowSkip: true,
                onConfirm: () => submitAcceptReject(flag, order_id),
            }) as any,
        );
    };
    const submitAcceptReject = async (
        flag: "approve" | "reject",
        orderId: number
    ) => {
        try {
            const data: I_Order_Approve_Reject_Request = {
                status: flag === "approve" ? "ACCEPTED" : "REJECTED",
                order_id: orderId,
                remarks: ""
            };

            const res = await orderApproveRejectUseCase.execute(data);

            if (res.ValidUserYN === "Y" && res.NoOfRecord > 0) {
                CommonToastModel("success", res.Msg, 5000);
                GetOrderDetails();
            } else {
                CommonToastModel("error", res.Msg, 5000);
            }
        } catch (error: any) {
            CommonToastModel("error", error.message, 5000);
        }
    };

    return (
        <View style={styles.mainContainer}>
            <CustomInnerPageHeader
                navigation={navigation}
                headerTitle={"Requisition Details"}
                height={100}
                onlyCashWs={false}
            />

            <View style={{ padding: 8 }}>
                <OrderListCardItem
                    item={{
                        oh_display_id: order_display_id || "-",
                        ConfirmedOn: confirmed_on || "-",
                        Distributor: distributor || "-",
                        ih_invoice_display_id: invoice_id || "-",
                        oh_status: "",
                    }}
                    showArrowButton={false}
                />
            </View>

            {isLoading ? (
                <View style={styles.shimmerContainer}>
                    <CustomShimmerEffect
                        count={1}
                        customComponent={<OrderDetailCardShimmer />}
                        height={350}
                        width="100%"
                        borderRadius={8}
                    />
                </View>
            ) : (
                <CustomFlatList
                    data={loadMoreData}
                    renderItem={({ item }) => (
                        <OrderDetailCardItem
                            item={item}
                            showActions={approveStatus === "PENDING"}
                            onAccept={() => handleApproveReject("approve")}
                            onReject={() => handleApproveReject("reject")}
                            status={approveStatus ?? ""}
                        />
                    )}
                    keyExtractor={(_, index) => index.toString()}
                    contentContainerStyle={styles.listContainer}
                    onEndReached={loadMore}
                    onEndReachedThreshold={0.5}
                    isApiCall={isApiCall}
                    hasMore={hasMore}
                    showShimmer={true}
                    shimmerComponent={<OrderDetailCardShimmer />}
                    shimmerHeight={350}
                    shimmerWidth="100%"
                    shimmerBorderRadius={8}
                    shimmerCount={1}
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
        padding: 10,
        paddingBottom: 100,
    },
    shimmerContainer: {
        marginHorizontal: 10,
        marginTop: 10,
    },
});

export default CashWsOrderApprovalDetails;
