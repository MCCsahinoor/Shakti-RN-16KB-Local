import { AvailableAmtResponse } from "../entities/LoyaltyReward/AvailableAmt.entities";
import { ProductListResponse } from "../entities/LoyaltyReward/ProductListResponse.entities";
import { OrderDtlsResponse } from "../entities/LoyaltyReward/OrderDtls.entities";

export interface ILoyaltyRewardRepository {
    getProductList(): Promise<ProductListResponse>;
    getProductDtls(params: IGetProductDetailsParams): Promise<any>;
    getAvailableAmt(): Promise<AvailableAmtResponse>;
    SubmitOrderDetails(params: ISubmitOrderDetailsParams): Promise<ISubmitOrderDetailsResponse>;
    getOrderDetails(): Promise<OrderDtlsResponse>;
    SendCardsMail(): Promise<ISendCardsMailResponse>;
}


export interface IGetProductDetailsParams {
    product_id: number;
}


export interface ISubmitOrderDetailsParams {
    address: Address
    products: Products[]
}

export interface Address {
    email: string
    firstname: string
    lastname: string
    telephone: string
}

export interface Products {
    currency: number
    price: number
    qty: number
    sku: string
    product_id: number
}

export interface ISubmitOrderDetailsResponse {
    NoOfRecord: number,
    Msg: string,
    ValidUserYN: string,
    data: any
}

export interface IGetOrderDetailsResponse {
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
}

export interface ISendCardsMailResponse {
    NoOfRecord: number,
    Msg: string,
    ValidUserYN: string,
    data: any
}
