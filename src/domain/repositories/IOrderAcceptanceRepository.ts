export interface I_Get_Lov_Details_Request {
    lov_type: string;
}

export interface I_Get_Order_List_Request {
    from_date: string;
    to_date: string;
    status: string;
}

export interface I_Get_Order_Details_Request {
    order_id: number;
}

export interface I_Order_Approve_Reject_Request {
    status: string;
    order_id: number;
    remarks: string;
}

export interface I_Order_Approve_Reject_Response {
    NoOfRecord: number,
    Msg: string,
    ValidUserYN: string,
    data: any
}

export interface IOrderAcceptanceRepository {
    GetLovDetails(data: I_Get_Lov_Details_Request): Promise<any>;
    GetOrderList(data: I_Get_Order_List_Request): Promise<any>;
    GetOrderDetails(data: I_Get_Order_Details_Request): Promise<any>;
    OrderApproveReject(data: I_Order_Approve_Reject_Request): Promise<I_Order_Approve_Reject_Response>;

}