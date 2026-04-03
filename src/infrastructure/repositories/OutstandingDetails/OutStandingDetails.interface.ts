export interface IOutStandingDetailsListResponse {
    UserValid: {
        ValidUserYN: string;
    };
    NoOfRecord: number;
    UsedToken: number;
    Ds: OutStandingDataSet[];
    Msg: LanguageMessages;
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

export interface OutStandingDataSet {
    Key: string;
    Value: TransactionData[] | PaginationInfo[]; // Discriminated union
}

export interface TransactionData {
    os_class: string;
    os_trx_no: string;
    os_trx_date: string;
    os_amount: number;
    os_age: number;
    asOn: string;
    dlr_dealer_name: string;
    trx_ind: string;
}

export interface PaginationInfo {
    page_no_desc: string;
    remaining_page: number;
    tot_amt: number;
}

export interface LanguageMessages {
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
