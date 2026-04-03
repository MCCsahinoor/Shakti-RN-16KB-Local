export interface I_GiftDeliveryAddressResponse {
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





export interface I_GiftDeliveryAddressGetResponseDetails {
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
    daa_dist_dlr_code: string;
    daa_name: string;
    daa_address_line_1: string;
    daa_address_line_2_landmark: string;
    daa_city: string;
    daa_state: string;
    daa_zip_code: string;
    daa_phone_no: string;
    daa_whatsapp_no: string;
    daa_email_id: string;
    created_user: string;
    created_date: Date;
    active: string;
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

