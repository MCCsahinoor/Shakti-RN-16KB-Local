import { IGetLeadMaterialListData } from "../entities/IdeaLeads/GetLeadMaterialListData.entities";
import { LeadMaterialPackSizeData } from "../entities/IdeaLeads/LeadMaterialPackSize.entities";
import { LeadMaterialProductEntities } from "../entities/IdeaLeads/LeadMaterialProduct.entities";
import { MaterialReqCategoryListEntities } from "../entities/IdeaLeads/MaterialReqCategoryList.entities";
import { MaterialReqGroupListEntities } from "../entities/IdeaLeads/MaterialReqGroupList.entities";
import { MaterialReqPackListEntities } from "../entities/IdeaLeads/MaterialReqPackList.entities";

export interface I_Get_Idea_Lead_List_Request {
    DealerCode: string;
    FrmDate: string;
    ToDate: string;
    LeadStatus: string;
    SearchKey: string;
}

export interface I_Get_Lead_Material_List_Request {
    LeadId: string;
}

export interface I_Get_Lead_Material_List_Response {
    NoOfRecord: number;
    Msg: string;
    isValideUser: string;
    data: IGetLeadMaterialListData[];
}

export interface I_Get_Lead_Material_Dtls_Request {
    lmd_id: string;
}

export interface I_Get_Lead_Material_Dtls_Res {
    NoOfRecord: number;
    Msg: string;
    isValideUser: string;
    MRPackSize: LeadMaterialPackSizeData[];
    MRProductDetails: LeadMaterialProductEntities[];
}

export interface I_Approve_Lead_Material_Request {
    JsonData: string;
}

export interface I_Approve_Lead_Material_Request_Response {
    NoOfRecord: number;
    Msg: string;
    isValideUser: string;
}

export interface I_Get_Material_Req_Category_List_Response {
    NoOfRecord: number;
    Msg: string;
    isValideUser: string;
    data: MaterialReqCategoryListEntities[];
}

export interface I_Get_Material_Req_Group_List_Req {
    CatCode: string;
}

export interface I_Get_Material_Req_Group_List_Response {
    NoOfRecord: number;
    Msg: string;
    isValideUser: string;
    data: MaterialReqGroupListEntities[];
}

export interface I_Get_Material_Req_Pack_List_Req {
    CatCode: string;
    GrpCode: string;
}

export interface I_Get_Material_Req_Pack_List_Response {
    NoOfRecord: number;
    Msg: string;
    isValideUser: string;
    data: MaterialReqPackListEntities[];
}
export interface I_IdeaLeadRepository {
    GetIdeaLeadList(data: I_Get_Idea_Lead_List_Request): Promise<any>;
    GetLeadMaterialList(data: I_Get_Lead_Material_List_Request): Promise<I_Get_Lead_Material_List_Response>;
    GetLeadMaterialDtls(data: I_Get_Lead_Material_Dtls_Request): Promise<I_Get_Lead_Material_Dtls_Res>;
    ApproveLeadMaterialRequest(data: I_Approve_Lead_Material_Request): Promise<I_Approve_Lead_Material_Request_Response>;
    GetMaterialReqCategoryList(): Promise<I_Get_Material_Req_Category_List_Response>;
    GetMaterialReqGroupList(data: I_Get_Material_Req_Group_List_Req): Promise<I_Get_Material_Req_Group_List_Response>;
    GetMaterialReqPackList(data: I_Get_Material_Req_Pack_List_Req): Promise<I_Get_Material_Req_Pack_List_Response>;
}