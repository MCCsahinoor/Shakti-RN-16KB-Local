export interface I_GetConfigDetails_Response {
    UserValid: UserValid;
    NoOfRecord: number;
    UsedToken: number;
    Ds: GetConfigDetails[];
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

export interface GetConfigDetails {
    Key: string;
    Value: ConfigDetailsValue[];
}

export interface ConfigDetailsValue {
    sku_code: string;
    prd_desc: null | string;
    margin: number;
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




export interface I_InsertConfigDetails_Response {
    UserValid: UserValid;
    NoOfRecord: number;
    UsedToken: number;
    Ds: null;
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


export interface I_GetConfigBase_Response {
    UserValid: UserValid;
    NoOfRecord: number;
    UsedToken: number;
    Ds: I_GetConfigBase_Response_Ds[];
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

export interface I_GetConfigBase_Response_Ds {
    Key: string;
    Value: I_GetConfigBase_Response_Value[];
}

export interface I_GetConfigBase_Response_Value {
    prd_code: string;
    prd_desc: string;
}

