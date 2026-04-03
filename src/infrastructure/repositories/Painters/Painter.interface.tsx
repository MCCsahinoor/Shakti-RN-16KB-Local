export interface IPainterDetails {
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

export interface IAccessoriesReqListResponse {
    UserValid: UserValid
    NoOfRecord: number
    UsedToken: number
    Ds: AccessoriesReqListData[]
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

export interface IPainterIdeaLinkListResponse {
    UserValid: UserValid
    NoOfRecord: number
    UsedToken: number
    Ds: PainterIdeaLinkListData[]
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

export interface D {
    Key: string;
    Value: PainterInfo[];
}

export interface AccessoriesReqListData {
    Key: string;
    Value: AccessoriesReqList[];
}

export interface PainterIdeaLinkListData {
    Key: string;
    Value: PainterIdeaLinkList[];
}

export interface PainterInfo {
    painter_code: string;
    painter_mobile: string;
    painter_name: string;
    painter_guid: string;
    sf_painter_id: string;
    max_token_cnt: number;
    listPainterModel: null;
}

export interface AccessoriesReqList {
    reqId: number
    painterGuid: string
    painter_name: string
    painter_code: string
    painter_mobile: string
    accessories_type: string
    accessories_desc: string
    date_of_purchase: string
    qty: number
    status: string
    approved_qty: number
    dealerCode: string
    dealerName: string
}

export interface PainterIdeaLinkList {
    regn: string
    depot_name: string
    idea_type: any
    idea_id: number
    idea_name_of_firm: string
    mobile_number: string
    registration_status: string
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
export interface IPainterDetailsReq {
    Mobile_No: string;
}

export interface PainterLinkedIdeaProps {
    label: string;
    value: string | number;
    displayType: 'show' | 'numberMasking' | 'card-header';
    icon: string;
    showHeaderLabel: boolean;
}

export interface I_PainterSellout_Gift_Request {
    painterCode: string,
    finYear: string
}
export interface IPainterSellout_Gift_Response {
    UserValid: UserValid
    NoOfRecord: number
    UsedToken: number
    Ds: PainterSellout_Gift_Data[]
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
export interface PainterSellout_Gift_Data {
    Key: string;
    Value: PainterSellout_Gift_List[];
}
export interface PainterSellout_Gift_List {
    schemeId: string
    giftDesc: string
    giftQty: number
    rwdRs: number
    status: string
}

export interface I_PainterColorAppDetails_Request {
    PainterMobile: string
}

export interface IPainterColorAppDetailsResponse {
    UserValid: UserValid
    NoOfRecord: number
    UsedToken: number
    Ds: PainterColorAppData
    Msg: Msg
    ObjStr: string
    Extra_string: string
    CorrectionFlag: string
}

export interface PainterColorAppData {
    Data: PainterColorAppDetailsList[]
}

export interface PainterColorAppDetailsList {
    SenderMobileNumber: string
    SharedDate: string
    SharedColorPallete: string
}

export interface IPainterSelloutPaymentResponse {
    UserValid: UserValid
    NoOfRecord: number
    UsedToken: number
    Ds: PainterSelloutPaymentData
    Msg: Msg
    ObjStr: string
    Extra_string: string
    CorrectionFlag: string
}

export interface PainterSelloutPaymentData {
    PaymentList: PaymentList[]
    BankDetails: BankDetails
}

export interface PaymentList {
    SchemeId: string
    TrxDate: string
    PaymentId: number
    BankTrxId: string
    BankRemarks: string
    BankCreditedDate: string
    BankStatus: string
    PAmount: number
    PVbtAmount: string
    PTaxAmount: number
    CreatedDate: string
}

export interface BankDetails {
    BankName: string
    AccNo: string
    IFSCCode: string
}