export interface I_CN_List_Vr_Request {
    Dlr_Code: string;
    frm_dt: string;
    to_dt: string;
}
export interface I_CN_Details_Request {
    cn_id: number;
    Dlr_Code: string;
}
export interface I_Pending_CN_List_Request {
    Dlr_Code: string;
}
export interface I_Pending_CN_List_Request {
    Dlr_Code: string;
}
export interface I_Get_Scheme_List_Vr_Request {
    Dlr_Code: string;
    TransId: string;
}
export interface I_Validate_OTP_Vr_Request {
    Dlr_Code: string;
    TransId: string;
    otp: string;
}
export interface IEValRepository {
    CNListVr1(data: I_CN_List_Vr_Request): Promise<any>;
    CNDetails(data: I_CN_Details_Request): Promise<any>;
    PendingCNListVr1(data: I_Pending_CN_List_Request): Promise<any>;
    GetSchemeListVr2(data: I_Get_Scheme_List_Vr_Request): Promise<any>;
    ValidateOTPVr2(data: I_Validate_OTP_Vr_Request): Promise<any>
}