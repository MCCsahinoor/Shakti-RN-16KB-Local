export interface I_Get_Site_Sampling_List {
    UserValid: UserValid
    NoOfRecord: number
    UsedToken: number
    Ds: ListValueData[]
    Msg: Msg
    ObjStr: string
    Extra_string: string
    CorrectionFlag: string
    MismatchReason: string
    SfTokenType: string
    PainterCode: string
    PainterMobileNo: string
    PainterName: string
    CreatedTimestamp: string
    DealerName: string
}

export interface I_Get_Site_Sampling_Dtls {
    UserValid: UserValid
    NoOfRecord: number
    UsedToken: number
    Ds: DetailValueData[]
    Msg: Msg
    ObjStr: string
    Extra_string: string
    CorrectionFlag: string
    MismatchReason: string
    SfTokenType: string
    PainterCode: string
    PainterMobileNo: string
    PainterName: string
    CreatedTimestamp: string
    DealerName: string
}

export interface I_Get_Site_Confirmation {
    UserValid: UserValid
    NoOfRecord: number
    UsedToken: number
    Ds: any[]
    Msg: Msg
    ObjStr: string
    Extra_string: string
    CorrectionFlag: string
    MismatchReason: string
    SfTokenType: string
    PainterCode: string
    PainterMobileNo: string
    PainterName: string
    CreatedTimestamp: string
    DealerName: string
}

export interface UserValid {
    ValidUserYN: string
}

export interface ListValueData {
    Key: string
    Value: ListValue[]
}

export interface DetailValueData {
    Key: string
    Value: DetailValue[]
}

export interface ListValue {
    samp_id: number
    samp_display_id: string
    depot_regn: string
    depot_name: string
    dealer_code: string
    dealer_name: string
    samp_date: string
    samp_type: string
    samp_status: string
    planned_by: string
}

export interface DetailValue {
    ssh_hdr_id: number
    site_id: number
    samp_display_id: string
    depot_regn: string
    depot_name: string
    dealer_code: string
    dealer_name: string
    samp_date: string
    samp_type: string
    samp_status: string
    painter_code: string
    painter_name: string
    painter_mobile: string
    qty: number
    sku_code: string
    sku_desc: string
    prd_code: string
    prd_desc: string
    customer_name: string
    customer_phone_no: string
    customer_address: string
    sku_apprv_yn: string
}

export interface Msg {
    en: string
    hi: string
    pa: string
    bn: string
    te: string
    ml: string
    ta: string
    kn: string
    mr: string
    gu: string
}