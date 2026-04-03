export interface I_Update_Stite_Material_Val_Approve_Reject_Request {
    approveYN: string,
    siteId: number,
    siteMaterialId: number,
}
export interface I_Update_Stite_Material_Val_Approve_Reject_Response {
    NoOfRecord: number,
    Msg: string,
    ValidUserYN: string,
    data: any
}
export interface I_Get_Site_Mapping_Dealer_Approval_List_Request {
    status: string;
}

export interface ISiteMaterialApprovalRepository {
    GetSiteMappingDealerApprovalList(data: I_Get_Site_Mapping_Dealer_Approval_List_Request): Promise<any>;
    UpdateStiteMaterialValApproveReject(data: I_Update_Stite_Material_Val_Approve_Reject_Request): Promise<I_Update_Stite_Material_Val_Approve_Reject_Response>;
    GetMappingValueApprovalLovDtls(): Promise<any>;
}