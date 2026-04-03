export interface I_SchemeLRPDlrSmry_Res {
    UserValid: UserValid;
    NoOfRecord: number;
    UsedToken: number;
    Ds: I_SchemeLRPDlr;
    Msg: Msg;
    ObjStr: string;
    Extra_string: string;
    CorrectionFlag: string;
    MismatchReason: string;
    SfTokenType: string;
    PainterCode: string;
    PainterMobileNo: string;
    PainterName: string;
    CreatedTimestamp: string;
    DealerName: string;
}

export interface I_SchemeLRPDlr {
    Table: I_DlrInfo[];
    Table1: any[];
}

export interface I_DlrInfo {
    dealer_code: string;
    dealer_name: string;
    appl_vol_tot: number;
    pntr_vol_tot: number;
    balance_vol: number;
}

export interface Msg {
    en: string;
    hi: string;
    pa: string;
    bn: string;
    te: string;
    ml: string;
    ta: string;
    kn: string;
    mr: string;
    gu: string;
}

export interface UserValid {
    ValidUserYN: string;
}


export interface I_SCHEME_OTP_VALIDATE_RES {
    UserValid: UserValid;
    NoOfRecord: number;
    UsedToken: number;
    Ds: I_SchemeResponse;
    Msg: Msg;
    ObjStr: string;
    Extra_string: string;
    CorrectionFlag: string;
    MismatchReason: string;
    SfTokenType: string;
    PainterCode: string;
    PainterMobileNo: string;
    PainterName: string;
    CreatedTimestamp: string;
    DealerName: string;
}

export interface I_SchemeResponse {
    Table: I_SchemeLRPDlr[];
}

export interface I_SchemeLRPDlr {
    status_code: number;
    Column1: string;
}
