export interface ICCDistOrderApprovalRepository {
  OrderApprovalGetPendingRetailer(
    params: OrderApprovalGetPendingRetailerParams,
  ): Promise<any>;
  OrderApprovalGetPendingList(
    params: OrderApprovalGetPendingListParams,
  ): Promise<any>;
  OrderApprovalUpdate(params: OrderApprovalUpdateParams): Promise<any>;
}

export interface OrderApprovalGetPendingRetailerParams {
  dist_code: string;
}

export interface OrderApprovalGetPendingListParams {
  dist_code: string;
  sd_id: string;
}

export interface OrderApprovalUpdateParams {
  jsonstr: any;
}
