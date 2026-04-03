import { GetConfigDetailsEntities } from "../../../../domain/entities/CBTintMaster/CBTintConfig/CBTintConfig.entities";
import { ConfigBaseEntities } from "../../../../domain/entities/CBTintMaster/CBTintConfig/ConfigBase.entities";
import { I_GetConfigBase_Req, I_GetConfigBase_Res, I_GetConfigDetails_Req, I_GetConfigDetails_Res, I_InsertConfigDetails_Req, I_InsertConfigDetails_Res, ICBTintConfigRepository } from "../../../../domain/repositories/CBTintMaster/ICBTintConfigRepository";
import { IQuotationLogRepositories } from "../../../../domain/repositories/CBTintMaster/IQuotationLogRepository";
import { ALL_ENDPOINTS } from "../../../adopter/Endpoints/endpoint";
import { PrivateHTTP } from "../../../adopter/http/PrivateHttp";
import { CREATE_FORMDATA } from "../../../services/network/network";
import { I_GetConfigBase_Response, I_GetConfigDetails_Response, I_InsertConfigDetails_Response } from "./CBTintConfig.interface";

export class CBTintConfigRepository implements ICBTintConfigRepository {

    private readonly privateHttp: PrivateHTTP;

    constructor() {
        this.privateHttp = new PrivateHTTP({ allowHeaders: true });
    }

    async GetConfigDetails(data: I_GetConfigDetails_Req): Promise<I_GetConfigDetails_Res> {
        const formData = data ? CREATE_FORMDATA(data) : null;
        const res = await this.privateHttp.post<I_GetConfigDetails_Response>(ALL_ENDPOINTS.GetConfigDetails, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
        const mainData = res.data;
        return {
            NoOfRecord: mainData?.NoOfRecord ?? 0,
            Msg: mainData?.Msg?.en ?? '',
            ValidUserYN: mainData?.UserValid.ValidUserYN ?? '',
            defaultMargin: mainData?.Ds && mainData?.Ds.length > 0 ? [mainData?.Ds[0].Value.map((item: any) => new GetConfigDetailsEntities(item, 'defaultMargin'))[0]] : [],
            otherMargin: mainData?.Ds && mainData?.Ds.length > 0 ? mainData?.Ds[0].Value.slice(1).map((item: any) => new GetConfigDetailsEntities(item, 'otherMargin')) : [],
        };
    }

    async InsertConfigDetails(data: I_InsertConfigDetails_Req): Promise<I_InsertConfigDetails_Res> {
        const formData = data ? CREATE_FORMDATA(data) : null;
        const res = await this.privateHttp.post<I_InsertConfigDetails_Response>(ALL_ENDPOINTS.InsertConfigDetails, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
        const mainData = res.data;
        return {
            NoOfRecord: mainData?.NoOfRecord ?? 0,
            Msg: mainData?.Msg?.en ?? '',
            ValidUserYN: mainData?.UserValid.ValidUserYN ?? '',
            data: [],
        };
    }

    async GetConfigBase(data: I_GetConfigBase_Req): Promise<I_GetConfigBase_Res> {
        const formData = data ? CREATE_FORMDATA(data) : null;
        const res = await this.privateHttp.post<I_GetConfigBase_Response>(ALL_ENDPOINTS.GetConfigBase, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
        const mainData = res.data;
        return {
            NoOfRecord: mainData?.NoOfRecord ?? 0,
            Msg: mainData?.Msg?.en ?? '',
            ValidUserYN: mainData?.UserValid.ValidUserYN ?? '',
            data: mainData?.Ds && mainData?.Ds.length > 0 ? mainData?.Ds[0].Value.map((item: any) => new ConfigBaseEntities(item)) : [],
        };
    }
}