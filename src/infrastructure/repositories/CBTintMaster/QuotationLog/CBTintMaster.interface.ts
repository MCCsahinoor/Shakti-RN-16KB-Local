export interface IQuotationLogResponse {
    UserValid: UserValid;
    NoOfRecord: number;
    UsedToken: number;
    Ds: D[];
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

export interface D {
    Key: string;
    Value: Value[];
}

export interface Value {
    eh_id: string;
    eh_cust_name: string;
    eh_cust_mobile: string;
    eh_date: string;
    sku_cnt: string;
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



export interface IQuotationLogDetailsResponse {
    UserValid: UserValid;
    NoOfRecord: number;
    UsedToken: number;
    Ds: DetailsDetails[];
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

export interface DetailsDetails {
    Key: string;
    Value: DetailsValue[];
}

export interface DetailsValue {
    clr_sku_code: string;
    clr_sku_desc: string;
    clr_sku_dnp: string;
    clr_sku_mrp: string;
    base_sku_code: string;
    base_sku_desc: string;
    base_sku_dnp: string;
    base_sku_mrp: string;
    sku_short_desc: string;
    RGB_CLRNT: string;
    scb_shot: string;
    RGB_COLOR: string;
    et_qty: string;
    scb_clr_code: string;
    scb_clr_name: string;
}


export interface IQuotationEstimateInsertResponse {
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

