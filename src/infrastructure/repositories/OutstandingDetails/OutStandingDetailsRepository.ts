import { OutStandingDetailsList, OutStandingListPageIgnation } from "../../../domain/entities/OutStandingDetails/OutStandingDetailsList";
import { OutStandingTypeList, OutStandingTypeListResponse, OutStandingTypeListResult } from "../../../domain/entities/OutStandingDetails/OutStandingTypeList";
import { RetailerTypeList, RetailerTypeListResponse, RetailerTypeListResult } from "../../../domain/entities/OutStandingDetails/ReatailerTypeList";
import { IGetDashboardSalesOSTrxParams, IGetRetailerListParams, IOutStandingListDataAll, IOutStandingTypeRepository } from "../../../domain/repositories/IOutStandingDetailsRepository";
import { ALL_ENDPOINTS } from "../../adopter/Endpoints/endpoint";
import { PrivateHTTP } from "../../adopter/http/PrivateHttp";
import { CREATE_FORMDATA } from "../../services/network/network";
import { IOutStandingDetailsListResponse } from "./OutStandingDetails.interface";

export class OutStandingDetailsRepository
    implements IOutStandingTypeRepository {
    privateHttp: PrivateHTTP;

    constructor() {
        this.privateHttp = new PrivateHTTP({ allowHeaders: true });
    }



    async getDashboardSalesOSTrx(credentials: IGetDashboardSalesOSTrxParams): Promise<IOutStandingListDataAll> {
        const formData = credentials ? CREATE_FORMDATA(credentials) : null;
        const res = await this.privateHttp.post<IOutStandingDetailsListResponse>(ALL_ENDPOINTS.GetDashboardSalesOSTrx, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
        const mainData = res.data;
        return {
            NoOfRecord: mainData?.NoOfRecord ?? 0,
            Msg: mainData?.Msg?.en ?? '',
            ValidUserYN: mainData?.UserValid.ValidUserYN ?? '',
            OutStandingDetailsListData: mainData?.Ds?.[0]?.Value?.map((item: any) => new OutStandingDetailsList(item)) ?? [],
            PageIgnationData: mainData?.Ds?.[1]?.Value?.map((item: any) => new OutStandingListPageIgnation(item)) ?? []
        }
    }

    async getOutStandingTypeList(): Promise<OutStandingTypeListResult> {
        const formData = null;
        const res = await this.privateHttp.post<any>(
            ALL_ENDPOINTS.GetOutStandingTypeList,
            formData,
            { headers: { 'Content-Type': 'multipart/form-data' } },
        );
        return res?.data
            ? OutStandingTypeList.processResponse(res.data as OutStandingTypeListResponse)
            : { result: [], isValid: false };
    }



    async getRetailerList(
        credentials: IGetRetailerListParams,
    ): Promise<RetailerTypeListResult> {
        const formData = credentials ? CREATE_FORMDATA(credentials) : null;
        const res = await this.privateHttp.post<any>(
            ALL_ENDPOINTS.GetRetailerList,
            formData,
            { headers: { 'Content-Type': 'multipart/form-data' } },
        );
        return res?.data
            ? RetailerTypeList.processResponse(res.data as RetailerTypeListResponse)
            : { result: [], isValid: false };
    }

}





