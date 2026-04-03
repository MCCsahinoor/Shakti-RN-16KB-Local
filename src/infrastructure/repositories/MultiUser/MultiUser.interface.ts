export interface I_Add_Multi_User_Response {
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



export interface I_Get_Multi_User_Response {
    UserValid: UserValid;
    NoOfRecord: number;
    UsedToken: number;
    Ds: Get_Multi_User_Data[];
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

export interface Get_Multi_User_Data {
    Key: string;
    Value: Get_Multi_User_Data_Value[];
}

export interface Get_Multi_User_Data_Value {
    dlr_code?: string;
    userDepotCodeEntity?: null;
    userIDEntity?: null;
    userPWDEntity?: null;
    userFirstNameEntity?: null;
    userLastNameEntity?: null;
    userGroupCodeEntity?: null;
    userEmailEntity?: null;
    userMobileEntity?: null;
    userDepartmentEntity?: null;
    userRealDepartmentEntity?: null;
    userStatusEntity?: null;
    currentFinancialYearEntity?: null;
    currentFinancialYearRangeEntity?: null;
    req_dlr_code?: string;
    req_mobile_no?: string;
    req_name?: string;
    req_email?: string;
    req_full_limited_access?: string;
    createduser?: null;
    UserApplicableMenu?: null;
    UserList?: null;
    flag?: null;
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
