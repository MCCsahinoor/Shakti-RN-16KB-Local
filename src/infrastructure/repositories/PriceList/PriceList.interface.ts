
// PRODUCT LIST WITH IMAGES --------
export interface I_ProductImageList {
    data: Data[]
}


export interface Data {
    UserValid: any;
    NoOfRecord: any;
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

export interface D {
    Key: string;
    Value: Value[];
}

export interface Value {
    cg_id: number;
    cg_name: CGName;
    oec_id: number;
    oec_desc: string;
    img: string;
}

export enum CGName {
    Core = "Core",
    Fringe = "Fringe",
    Premium = "Premium",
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


//  PRODUCT SHADE LIST WITH IMAGES --------


// export interface I_ProductShadeList {
//     data: ShadeData[]
// }

export interface I_ProductShadeList {
    data: ShadeData[];
}

export interface ShadeData {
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
    shd_code: string;
    shd_desc: string;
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


