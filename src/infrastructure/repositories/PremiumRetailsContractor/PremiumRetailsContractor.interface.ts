export interface IPremiumRetailsContractorResponse {
    AcceptRejectList: AcceptRejectList[];
    PainterList: PainterList[];
}

export interface AcceptRejectList {
    region: string;
    depot: string;
    dealer: string;
    painter_name: string;
    painter_code: string;
    painter_mobile: string;
    painter_guid: string;
    painter_status: string;
    painter_active_status: string;
    prc_accept_yn: string;
    accept_reject_date: string;
}

export interface PainterList {
    region: string;
    depot: string;
    depot_code: string;
    dealer_number: string;
    painter_name: string;
    painter_code: string;
    painter_mobile: string;
    painter_guid: string;
    painter_sfid: string;
    painter_status: string;
    painter_active_status: string;
}



export interface InsertPremierRetailContractorAcceptRejectResponse {
    UserValid: UserValid;
    NoOfRecord: number;
    UsedToken: number;
    Ds: any;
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