import { OrderListResponse } from "../entities/OrderList/OrderListResponse";
export interface I_Order_List_Request {
    dealerCode: string;
    childCode: string;
    fromDate: string;
    toDate: string;
    indicator: string;
    pgNo: number;
}

export interface IOrderListRepository {
    GetOrderList(credentials: I_Order_List_Request): Promise<OrderListResponse>;
}




