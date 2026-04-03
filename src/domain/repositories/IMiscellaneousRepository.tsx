import { UrbanSiteApprovalResponse } from '../entities/Miscellaneous/UrbanSiteApproval/UrbanSiteApprovalResponse.entities';
import { IdeaApprovalResponse } from '../entities/Miscellaneous/IdeaApproval/IdeaApprovalResponse.entities';

export interface I_Get_Idea_Lead_List_Request {
  DealerCode: string;
  FrmDate: string;
  ToDate: string;
  LeadStatus: string;
  SearchKey: string;
}
export interface I_Get_Payment_Term_List_Vr {
  Dlr_Code: string;
  Status: string;
  Keyword: string;
}
export interface I_Status_Update_Request {
  LeadId: number;
  Srl: number;
  Status: string;
  Remarks: string;
}
export interface I_Status_Update_Response {
  NoOfRecord: number;
  Msg: string;
  ValidUserYN: string;
  data: any;
}
export interface I_Get_Urban_Lead_Order_List_Request {
  Dlr_Code: string;
  Search_Key: string;
  from_dt: string;
  to_dt: string;
}
export interface I_Get_Urban_Lead_Order_Dtls_Request {
  LeadId: string;
  OrderId: string;
}
export interface I_Urban_Lead_Order_Confirmation_Request {
  lead_id: string;
  order_id: string;
  apprv_yn: string;
  remarks: string;
}

export interface I_Get_Urban_Site_Approval_Dtls_Request {
  from_date: string;
  to_date: string;
}
export interface I_Urban_Lead_Order_Confirmation_Response {
  NoOfRecord: number;
  Msg: string;
  ValidUserYN: string;
  data: any;
}

export interface I_InsertUpdateUrbanSiteApprovReject_Request {
  ulm_id: number;
  actual_project_value: number;
  apprv_yn: string;
  remarks: string;
}

export interface I_Get_Idea_Approval_Dtls_Request {
  from_date: string;
  to_date: string;
}

export interface I_InsertUpdateIdeaApprovReject_Request {
  ulm_id: number;
  actual_project_value: number;
  apprv_yn: string;
  remarks: string;
}

export interface IMiscellaneousRepository {
  GetLOV(): Promise<any>;
  GetPaymentTermListVr1(data: I_Get_Payment_Term_List_Vr): Promise<any>;
  StatusUpdate(
    data: I_Status_Update_Request,
  ): Promise<I_Status_Update_Response>;
  GetUrbanLeadOrderList(
    data: I_Get_Urban_Lead_Order_List_Request,
  ): Promise<any>;
  GetUrbanLeadOrderDtls(
    data: I_Get_Urban_Lead_Order_Dtls_Request,
  ): Promise<any>;
  UrbanLeadOrderConfirmation(
    data: I_Urban_Lead_Order_Confirmation_Request,
  ): Promise<I_Urban_Lead_Order_Confirmation_Response>;
  GetUrbanSiteApprovalDtls(
    data: I_Get_Urban_Site_Approval_Dtls_Request,
  ): Promise<UrbanSiteApprovalResponse>;
  InsertUpdateUrbanSiteApprovReject(
    data: I_InsertUpdateUrbanSiteApprovReject_Request,
  ): Promise<any>;
  GetIdeaApprovalDtls(
    data: I_Get_Idea_Approval_Dtls_Request,
  ): Promise<IdeaApprovalResponse>;
  InsertUpdateIdeaApprovReject(
    data: I_InsertUpdateIdeaApprovReject_Request,
  ): Promise<any>;
}
