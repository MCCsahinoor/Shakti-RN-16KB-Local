export interface IEliteCircleDetailsResponse {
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
    Value: Value;
}

export interface Value {
    Table: Table[];
    Table1: Table1[];
}

export interface Table {
    dlr_code: string;
    dlr_name: string;
    dlr_rank: string;
    dlr_status: string;
}

export interface Table1 {
    rank: number;
    dlr_name: string;
    depot: string;
    qualification_status: QualificationStatus;
    flag: Flag;
}

export type Flag = "N";

export type QualificationStatus = "Q" | "NQ";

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
