import { GetSiteSamplingDtlsDataEntities, GetSiteSamplingListDataEntities } from "../entities/SiteSampling/GetSiteSamplingListData.entities";

export interface I_Get_Site_Sampling_List_Request {
    FrmDt: string;
    ToDt: string;
}

export interface I_Get_Site_Sampling_List_Response {
    NoOfRecord: number;
    Msg: string;
    isValideUser: string;
    data: GetSiteSamplingListDataEntities[]
}

export interface I_Get_Site_Sampling_Dtls_Request {
    Samp_Id: number;
}

export interface I_Get_Site_Sampling_Dtls_Response {
    NoOfRecord: number;
    Msg: string;
    isValideUser: string;
    data: GetSiteSamplingDtlsDataEntities[]
}

export interface I_Get_Site_Confirmation_Request {
    samp_id: number;
    site_id: number;
    painter_id: string;
    sku_code: string;
    apprv_yn: string
}

export interface I_Get_Site_Confirmation_Response {
    NoOfRecord: number;
    Msg: string;
    isValideUser: string;
    data: any[]
}

export interface I_SiteSamplingRepository {
    GetSamplingList(data: I_Get_Site_Sampling_List_Request): Promise<I_Get_Site_Sampling_List_Response>;
    GetSiteSamplingDtls(data: I_Get_Site_Sampling_Dtls_Request): Promise<I_Get_Site_Sampling_Dtls_Response>;
    GetSiteConfirmation(data: I_Get_Site_Confirmation_Request): Promise<I_Get_Site_Confirmation_Response>;
}