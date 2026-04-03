import { ALL_ENDPOINTS } from "../../adopter/Endpoints/endpoint";
import { PrivateHTTP } from "../../adopter/http/PrivateHttp";
import { I_GiftDeliveryAddressFormDataRequest, I_GiftDeliveryAddressGetData, I_GiftDeliveryAddressGetRequest, I_GiftDeliveryAddressInsert, IGiftDeliveryAddressRepository } from "../../../domain/repositories/IGiftDeliveryAddressRepository";
import { CREATE_FORMDATA } from "../../services/network/network";
import { I_GiftDeliveryAddressGetResponseDetails, I_GiftDeliveryAddressResponse } from "./GiftDeliveryAddress.interface";
import { GetDeliveryAddressData } from "../../../domain/entities/DeliveryAddress/GetDeliveryAddress.entities";

export class GiftDeliveryAddressRepository implements IGiftDeliveryAddressRepository {
    private readonly privateHttp: PrivateHTTP;

    constructor() {
        this.privateHttp = new PrivateHTTP({ allowHeaders: true });
    }

    async GiftDeliveryAddressInsert(credentials: I_GiftDeliveryAddressFormDataRequest): Promise<I_GiftDeliveryAddressInsert> {
        const formData = credentials ? CREATE_FORMDATA(credentials) : null;
        const res = await this.privateHttp.post<I_GiftDeliveryAddressResponse>(ALL_ENDPOINTS.SaveAmazonAddress, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
        const mainData = res.data;
        return {
            NoOfRecord: mainData?.NoOfRecord || 0,
            data: [],
            Msg: mainData?.Msg.en || '',
            isValidUser: mainData?.UserValid.ValidUserYN || '',
        }
    }

    async GiftDeliveryAddressGet(credentials: I_GiftDeliveryAddressGetRequest): Promise<I_GiftDeliveryAddressGetData> {
        const formData = credentials ? CREATE_FORMDATA(credentials) : null;
        const res = await this.privateHttp.post<I_GiftDeliveryAddressGetResponseDetails>(ALL_ENDPOINTS.GetAmazonAddress, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
        const mainData = res.data;
        return {
            NoOfRecord: mainData?.NoOfRecord || 0,
            data: mainData?.Ds.find(item => item.Key === 'Table0')?.Value?.map((item: any) => new GetDeliveryAddressData(item)) || [],
            Msg: mainData?.Msg.en || '',
            isValidUser: mainData?.UserValid.ValidUserYN || '',
        }
    }

}