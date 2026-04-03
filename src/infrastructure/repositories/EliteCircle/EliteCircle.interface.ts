export interface IGetEliteCircleDlrResponse {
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
}

export interface Table {
    elite_circle_appl: string;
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
