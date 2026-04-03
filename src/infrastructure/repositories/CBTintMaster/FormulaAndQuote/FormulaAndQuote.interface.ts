// ***** SHADE CARD RESPONSE ***** //
export interface I_GetShadecard_Vr1_Response {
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
    scb_shade_card: string;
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




// ***** SHADE SEARCH RESPONSE ***** //
export interface I_ShadeSearch_Response {
    UserValid: UserValid;
    NoOfRecord: number;
    UsedToken: number;
    Ds: Data[];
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

export interface Data {
    Key: string;
    Value: Value[];
}

export interface Value {
    scb_clr_code: string;
    scb_clr_name: string;
    RGB: string;
    bc_shade_card: string;
}



// ***** PRODUCT LIST RESPONSE ***** //
export interface I_GetProductList_Response {
    UserValid: UserValid;
    NoOfRecord: number;
    UsedToken: number;
    Ds: ProductTable[];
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

export interface ProductTable {
    Key: string;
    Value: ProductData[];
}

export interface ProductData {
    prd_code: string;
    prd_desc: string;
}




// ***** PACK SIZE RESPONSE ***** //
export interface I_GetPackSize_Response {
    UserValid: UserValid;
    NoOfRecord: number;
    UsedToken: number;
    Ds: SKUData[];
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

export interface SKUData {
    Key: string;
    Value: SKUDataValues[];
}

export interface SKUDataValues {
    sku_code: string;
    sku_desc: string;
    sku_pack_size: string;
}



// ***** FORMULA DETAILS RESPONSE ***** //
export interface I_GetFormulaData_Response {
    UserValid: UserValid;
    NoOfRecord: number;
    UsedToken: number;
    Ds: FormulaData[];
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
export interface FormulaData {
    Key: string;
    Value: FormulaDataValue[];
}
export interface FormulaDataValue {
    clr_sku_code: string;
    clr_sku_desc: string;
    clr_sku_gst: number;
    clr_sku_dnp: number;
    clr_sku_mrp: number;
    base_sku_code: string;
    base_sku_desc: string;
    base_sku_dnp: number;
    base_sku_gst: number;
    base_sku_mrp: number;
    sku_short_desc: string;
    RGB: string;
    scb_shot: number;
    version_desc: string;
    clr_sku_mrp_yn: string;
    base_sku_mrp_yn: string;
} 


// ***** CHECK ACCESS RESPONSE ***** //
export interface I_CheckAccess_Response {
    UserValid: UserValid;
    NoOfRecord: number;
    UsedToken: number;
    Ds: IAccessData[];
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

export interface IAccessData {
    Key: string;
    Value: IAccessDataValue[];
}

export interface IAccessDataValue {
    msg: string;
    validatestatus: string;
}
