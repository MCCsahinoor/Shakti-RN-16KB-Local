export interface I_SchemeLRPDlrSmry_Request {
    dealer_code: string;
}

export interface I_SchemeLRPDlrSmry_Response {
    details: Detail[];
    history: History[];
}

export interface Detail {
    dealer_code: string;
    dealer_name: string;
    scheme_name: string;
    scheme_period: string;
    appl_vol_tot: number;
    pntr_vol_tot: number;
    balance_vol: number;
}

export interface History {
    painter_guid: string;
    painter_code: string;
    painter_name: string;
    painter_mobile: string;
    dbt_amount: number;
    redeemed_on: string;
}

export interface I_ValidateOTPSchemes {
    dealer_code: string,
    painter_guid: string,
    redeem_otp: string
}

export interface I_ValidateOTPSchemes_Response {
    status_code: number;
    Column1: string;
}


export interface I_SearchPaintsScheme_Request {
    dealer_code: string,
    painter_mobile: string
}

export interface I_SearchPaintsScheme_Res {
    painter_guid: string;
    painter_code: string;
    painter_name: string;
    painter_mobile: string;
}

export interface IPrimaryLinkedSecondary {
    SchemeLRPDlrSmry(data: I_SchemeLRPDlrSmry_Request): Promise<I_SchemeLRPDlrSmry_Response>;
    SchemeLRPsearchPntr(data: I_SearchPaintsScheme_Request): Promise<I_SearchPaintsScheme_Res>;
    SchemeLRPvalidateOTP(data: I_ValidateOTPSchemes): Promise<I_ValidateOTPSchemes_Response>;
}