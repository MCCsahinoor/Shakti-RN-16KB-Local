import { QuotationLog } from "../../../../domain/entities/CBTintMaster/QuotationLog/QuotationLog.entities";
import { QuotationLogDetailsEntities } from "../../../../domain/entities/CBTintMaster/QuotationLog/QuotationLogDetails.entities";
import { IQuotationLogReq, IQuotationLogRepositories, IQuotationLogFinalResponse, IQuotationLogDetailsReq, IQuotationLogDetailsFinalResponse, IQuotationEstimateInsertRes, IQuotationEstimateInsertReq } from "../../../../domain/repositories/CBTintMaster/IQuotationLogRepository";
import { ALL_ENDPOINTS } from "../../../adopter/Endpoints/endpoint";
import { PrivateHTTP } from "../../../adopter/http/PrivateHttp";
import { CREATE_FORMDATA } from "../../../services/network/network";
import { IQuotationEstimateInsertResponse, IQuotationLogDetailsResponse, IQuotationLogResponse } from "./CBTintMaster.interface";

export class QuotationLogRepository implements IQuotationLogRepositories {

    private readonly privateHttp: PrivateHTTP;

    constructor() {
        this.privateHttp = new PrivateHTTP({ allowHeaders: true });
    }

    async getQuotationLog(data: IQuotationLogReq): Promise<IQuotationLogFinalResponse> {
        const formData = data ? CREATE_FORMDATA(data) : null;
        const res = await this.privateHttp.post<IQuotationLogResponse>(ALL_ENDPOINTS.EstimateGetList, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
        const mainData = res.data;
        return {
            NoOfRecord: mainData?.NoOfRecord ?? 0,
            Msg: mainData?.Msg?.en ?? '',
            ValidUserYN: mainData?.UserValid.ValidUserYN ?? '',
            data: mainData?.Ds && mainData?.Ds.length > 0 ? mainData?.Ds[0].Value.map((item: any) => new QuotationLog(item)) : [],
        };
    }

    async getQuotationLogDetails(data: IQuotationLogDetailsReq): Promise<IQuotationLogDetailsFinalResponse> {
        const formData = data ? CREATE_FORMDATA(data) : null;
        const res = await this.privateHttp.post<IQuotationLogDetailsResponse>(ALL_ENDPOINTS.EstimateGetDetails, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
        const mainData = res.data;
        return {
            NoOfRecord: mainData?.NoOfRecord ?? 0,
            Msg: mainData?.Msg?.en ?? '',
            ValidUserYN: mainData?.UserValid.ValidUserYN ?? '',
            data: mainData?.Ds && mainData?.Ds.length > 0 ? mainData?.Ds[0].Value.map((item: any) => new QuotationLogDetailsEntities(item)) : [],
        };
    }

    async quotationEstimateInsert(data: IQuotationEstimateInsertReq): Promise<IQuotationEstimateInsertRes> {
        const formData = data ? CREATE_FORMDATA(data) : null;
        const res = await this.privateHttp.post<IQuotationEstimateInsertResponse>(ALL_ENDPOINTS.EstimateInsert, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
        const mainData = res.data;
        return {
            NoOfRecord: mainData?.NoOfRecord ?? 0,
            Msg: mainData?.Msg?.en ?? '',
            ValidUserYN: mainData?.UserValid.ValidUserYN ?? '',
            data: [],
        };
    }
}