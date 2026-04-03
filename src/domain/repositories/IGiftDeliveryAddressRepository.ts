import { GetDeliveryAddressData } from "../entities/DeliveryAddress/GetDeliveryAddress.entities";

export interface I_GiftDeliveryAddressFormDataRequest {
    name: string;
    address1: string;
    address2: string;
    city: string;
    zipCode: string;
    state: string;
    mobile: string;
    whatsapp: string;
    email: string;
    dealerCode: string;
}

export interface I_GiftDeliveryAddressInsert {
    NoOfRecord: number,
    data: any,
    Msg: string,
    isValidUser: string,
}

export interface I_GiftDeliveryAddressGetRequest {
    dealerCode: string;
}


export interface I_GiftDeliveryAddressGetData {
    NoOfRecord: number,
    data: GetDeliveryAddressData[],
    Msg: string,
    isValidUser: string,
}

export interface IGiftDeliveryAddressRepository {
    GiftDeliveryAddressInsert(credentials: I_GiftDeliveryAddressFormDataRequest): Promise<I_GiftDeliveryAddressInsert>;
    GiftDeliveryAddressGet(credentials: I_GiftDeliveryAddressGetRequest): Promise<I_GiftDeliveryAddressGetData>;
}