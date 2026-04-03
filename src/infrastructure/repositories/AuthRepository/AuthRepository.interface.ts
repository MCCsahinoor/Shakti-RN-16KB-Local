// ************** ValidateUserLogin API Response Interface Start ************** //
export interface I_UserLoginDetails {
    authToken: string;
    ValidUserYN: Yn;
    msg: Msg;
    usp_user_id: string;
    fullName: string;
    userMobile: string;
    userMail: string;
    menu: null;
    userGroupCode: string;
    userDesig: string;
    userTrackableYN: string;
    distributorYN: null;
    adMdYN: null;
    default_dlr: string;
    userDepot: null;
    userLov: any[];
    dlrAcLink: any[];
    bdFinYear: BdFinYear[];
    mobileMenu: MobileMenu[];
    WhatsAppConsentCount: string;
    cust_type: null;
    gift_survey_yn: null;
    wssd_id: null;
    dlr_code: null;
    access_level: null;
    msgCountPromo: string;
    default_dlr_grp: string;
    default_dlr_name: string;
    amazon_addr_yn: string;
    esam1VisibleYN: Yn;
    esam2VisibleYN: Yn;
    cust_sub_type: string;
    sub_dlr_kyc_yn: Yn;
    gift_address_updated_yn: GiftAddressUpdatedYn[];
}

export enum Yn {
    N = "N",
    Y = "Y",
}

export interface BdFinYear {
    fin_year: string;
}

export interface GiftAddressUpdatedYn {
    gift_address_updated_yn: Yn;
}

export interface MobileMenu {
    mm_grp_id: number;
    mm_grp_name: string;
    mm_grp_icon: string;
    mm_menu_code: string;
    mm_menu_name: string;
    mm_menu_icon: string;
    mm_web_form_link: string;
    mm_web_yn: Yn;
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
// ************** ValidateUserLogin API Response Interface End ************** //

export interface I_SessionStatus {
    ValidSession: string;
    MsgCount: string;
    WhatsAppConsentCount: string;
    gift_survey_yn: string;
    msgCountPromo: string;
}

// ************** DeleteDeviceRegistration API Response Interface Start ************** //

export interface I_DeleteDeviceRegistration {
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
// ************** DeleteDeviceRegistration API Response Interface End ************** //


// ************** Daily Invoice Mail API Response Interface Start ************** //
export interface I_DailyInvoiceMailResponse {
    UserValid: UserValid;
    NoOfRecord: number;
    UsedToken: number;
    Ds: I_DailyInvoiceMailD[];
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

export interface I_DailyInvoiceMailD {
    Key: string;
    Value: Value;
}

export interface Value {
    Table: Table[];
}

export interface Table {
    acct_code: string;
    acct_name: string;
    acct_mail_id: string;
    mail_change_note: string;
}
// ************** Daily Invoice Mail API Response Interface End ************** //