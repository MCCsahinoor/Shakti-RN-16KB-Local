export interface I_CN_List_Request {
    Dlr_Code: string;
    frm_dt: string;
    to_dt: string;
}
export interface I_CN_Details_Request {
    Dlr_Code: string;
    cn_id: string;
}
export interface I_Validate_Trial_Token_Request {
    TrialTokenKey: string;
    Dlr_Code: string;
}
export interface I_Trial_Token_Update_Painter_Request {
    TrialTokenKey: string;
    Dlr_Code: string;
}
export interface I_Trial_Token_Update_Painter_Response {
    NoOfRecord: number;
    Msg: string;
    ValidUserYN: string;
}
export interface I_Pending_CN_List_Requrest {
    Dlr_Code: string;
}
export interface ITrialCouponsRepository {
    CNList(data: I_CN_List_Request): Promise<any>;
    CNDetails(data: I_CN_Details_Request): Promise<any>;
    ValidateTrialToken(data: I_Validate_Trial_Token_Request): Promise<any>
    TrialTokenUpdatePainter(data: I_Trial_Token_Update_Painter_Request): Promise<I_Trial_Token_Update_Painter_Response>
    PendingCNList(data: I_Pending_CN_List_Requrest): Promise<any>
}