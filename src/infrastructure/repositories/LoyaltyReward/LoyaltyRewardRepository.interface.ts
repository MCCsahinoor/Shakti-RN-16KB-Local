export interface IGetProductListResponse {
    UserValid: UserValid
    NoOfRecord: number
    UsedToken: number
    Ds: IGetProductListValue[]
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
export interface IGetProductListValue {
    Key: string
    Value: ProductListValue[]
}
export interface ProductListValue {
    product_id: number
    product_sku: string
    brand_code: string
    brand_name: string
    product_name: string
    short_desc: string
    product_type: string
    img_thumbnail: string
    img_small: string
}

export interface IGetProductDtlsResponse {
    UserValid: UserValid
    NoOfRecord: number
    UsedToken: number
    Ds: IGetProductDtlsValue[]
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
export interface IGetProductDtlsValue {
    Key: string
    Value: ProductDtlsValue[]
}
export interface ProductDtlsValue {
    product_id: number
    product_sku: string
    product_brand_name: string
    product_name: string
    product_short_desc: string
    product_full_desc: string
    product_type: string
    price_type: string
    price_denominations: string
    price_min: number
    price_max: number
    price_currency_code: string
    price_currency_symbol: string
    price_currency_numeric_code: number
    img_thumbnail: string
    img_mobile: string
    img_base: string
    img_small: string
}

export interface IGetAvailableAmtResponse {
    UserValid: UserValid
    NoOfRecord: number
    UsedToken: number
    Ds: IGetAvailableAmtValue[]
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
export interface IGetAvailableAmtValue {
    Key: string
    Value: GetAvailableAmtValue[]
}

export interface GetAvailableAmtValue {
    dealer_code: string
    available_amt: number
}

export interface IGetAvailableAmtResponse {
    UserValid: UserValid
    NoOfRecord: number
    UsedToken: number
    Ds: IGetAvailableAmtValue[]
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
export interface IGetAvailableAmtValue {
    Key: string
    Value: GetAvailableAmtValue[]
}

export interface GetAvailableAmtValue {
    dealer_code: string
    available_amt: number
}

export interface IGetOrderDetailsResponse {
    UserValid: UserValid
    NoOfRecord: number
    UsedToken: number
    Ds: IGetOrderDetailsValue[]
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
export interface IGetOrderDetailsValue {
    Key: string
    Value: GetOrderDetailsValue[]
}

export interface GetOrderDetailsValue {
    dealer_code: string
    address_firstname: string
    address_lastname: string
    address_telephone: string
    address_email: string
    order_refno: string
    order_status: string
    ordered_on: string
    product_id: number
    product_sku: string
    product_price: number
    order_qty: number
    order_total_amt: number
    product_name: string
    product_short_desc: string
    product_price_currency_code: string
    product_price_currency_symbol: string
    product_img_thumbnail: string
    show_card_yn?: string
}

export interface ISubmitOrderDetailsResponse {
    UserValid: UserValid
    NoOfRecord: number
    UsedToken: number
    Ds: any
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

export interface ISendCardsMailApiResponse {
    UserValid: UserValid
    NoOfRecord: number
    UsedToken: number
    Ds: any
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


export interface UserValid {
    ValidUserYN: string
}

export interface Msg {
    en: string
    hi: string
    pa: string
    bn: string
    te: string
    ml: string
    ta: string
    kn: string
    mr: string
    gu: string
}




