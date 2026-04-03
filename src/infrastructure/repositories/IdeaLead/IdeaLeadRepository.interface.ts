export interface I_Lead_Material_List {
    UserValid: UserValid;
    NoOfRecord: number;
    UsedToken: number;
    Ds: ValueData[];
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

export interface ValueData {
    Key: string;
    Value: Values[];
}

export interface Values {
    lmm_id: string;
    row_no: string;
    lead_id: string;
    created_date: string;
    aprv_yn: string;
    dlr_aprv_status: string;
    total_value: string;
    total_volume: string;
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



// Get Lead Material Dtls
export interface I_Get_Lead_Material_Dtls_Response {
    UserValid: UserValid;
    NoOfRecord: number;
    UsedToken: number;
    Ds: ResponseData[];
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

export interface ResponseData {
    Key: string;
    Value: ResponseDataValue[];
}

export interface ResponseDataValue {
    lmd_id?: number;
    srl_no?: number;
    cat_code: string;
    cat_desc?: string;
    grp_code: number;
    grp_desc?: string;
    pkt_code: number;
    pkt_desc: string;
    product?: string;
    asp_value: number;
    quantity?: number;
    created_date?: string;
    aprv_yn?: string;
    aprv_pkt?: number;
    aprv_asp?: number;
    aprv_qty?: number;
    vol?: number;
}