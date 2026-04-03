export interface I_getAccessoriesReqList_Response {
    Key:   string;
    Value: I_getAccessoriesReqList_ValueResponse[];
}

export interface I_getAccessoriesReqList_ValueResponse {
    painter_code:   string;
    painter_name:   string;
    painter_mobile: string;
    cnt_total:      number;
    cnt_pending:    number;
    cnt_approved:   number;
    cnt_rejected: number;
    painter_guid: string;
}

export interface I_slcProductList_Response {
    Key:   string;
    Value: I_slcProductList_ValueResponse[];
}

export interface I_slcProductList_ValueResponse {
    product_code:    string;
    product_name:    string;
    product_vol:     number;
    trx_id:          string;
    approval_status: string;
    painter_code:    string;
    painter_guid:    string;
    painter_name:    string;
    painter_mobile:  string;
    token_code: string;
    trx_date: string;
}


export interface I_SubmitSlcApprovalData_Response {
    UserValid:        UserValid;
    NoOfRecord:       number;
    UsedToken:        number;
    Ds:               null;
    Msg:              I_SubmitSlcApprovalData_Msg;
    ObjStr:           string;
    Extra_string:     string;
    CorrectionFlag:   string;
    MismatchReason:   string;
    SfTokenType:      string;
    PainterCode:      string;
    PainterMobileNo:  string;
    PainterName:      string;
    CreatedTimestamp: string;
    DealerName:       string;
}

export interface I_SubmitSlcApprovalData_Msg {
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