import { GetSiteSamplingDtlsDataEntities, GetSiteSamplingListDataEntities } from "../../../domain/entities/SiteSampling/GetSiteSamplingListData.entities";
import { I_Get_Site_Confirmation_Request, I_Get_Site_Confirmation_Response, I_Get_Site_Sampling_Dtls_Request, I_Get_Site_Sampling_List_Request, I_Get_Site_Sampling_List_Response, I_SiteSamplingRepository } from "../../../domain/repositories/ISiteSamplingRepository";
import { ALL_ENDPOINTS } from "../../adopter/Endpoints/endpoint";
import { PrivateHTTP } from "../../adopter/http/PrivateHttp";
import { I_Get_Site_Confirmation, I_Get_Site_Sampling_Dtls, I_Get_Site_Sampling_List } from "./SiteSamplingRepository.interface";

export class SiteSamplingRepository implements I_SiteSamplingRepository {
    private readonly privateHttp: PrivateHTTP;

    constructor() {
        this.privateHttp = new PrivateHTTP({ allowHeaders: true });
    }

    async GetSamplingList(siteSamplingListData: I_Get_Site_Sampling_List_Request): Promise<I_Get_Site_Sampling_List_Response> {
        const res = await this.privateHttp.get<I_Get_Site_Sampling_List>(ALL_ENDPOINTS.GetSiteSamplingList, { params: siteSamplingListData });
        const SamplingListData = res.data;
        return {
            NoOfRecord: SamplingListData?.NoOfRecord || 0,
            Msg: SamplingListData?.Msg?.en ?? '',
            isValideUser: SamplingListData?.UserValid?.ValidUserYN ?? '',
            data: SamplingListData?.Ds?.[0] && SamplingListData?.Ds?.[0]?.Value && SamplingListData?.Ds?.[0]?.Value?.length > 0 ? SamplingListData?.Ds?.[0]?.Value?.map((item: any) => new GetSiteSamplingListDataEntities(item)) : [],
        };
    }

    async GetSiteSamplingDtls(siteSamplingDtlsData: I_Get_Site_Sampling_Dtls_Request): Promise<any> {
        const res = await this.privateHttp.get<I_Get_Site_Sampling_Dtls>(ALL_ENDPOINTS.GetSiteSamplingDtls, { params: siteSamplingDtlsData });
        const SamplingDtlsData = res.data;
        return {
            NoOfRecord: SamplingDtlsData?.NoOfRecord || 0,
            Msg: SamplingDtlsData?.Msg?.en ?? '',
            isValideUser: SamplingDtlsData?.UserValid?.ValidUserYN ?? '',
            data: SamplingDtlsData?.Ds?.[0] && SamplingDtlsData?.Ds?.[0]?.Value && SamplingDtlsData?.Ds?.[0]?.Value?.length > 0 ? SamplingDtlsData?.Ds?.[0]?.Value?.map((item: any) => new GetSiteSamplingDtlsDataEntities(item)) : [],
        };
    }

    async GetSiteConfirmation(siteConfirmationData: I_Get_Site_Confirmation_Request): Promise<I_Get_Site_Confirmation_Response> {
        const res = await this.privateHttp.get<I_Get_Site_Confirmation>(ALL_ENDPOINTS.GetSiteConfirmation, { params: siteConfirmationData });
        const SamplingConfirmation = res.data;
        return {
            NoOfRecord: SamplingConfirmation?.NoOfRecord || 0,
            Msg: SamplingConfirmation?.Msg?.en ?? '',
            isValideUser: SamplingConfirmation?.UserValid?.ValidUserYN ?? '',
            data: SamplingConfirmation?.Ds?.[0] && SamplingConfirmation?.Ds?.[0]?.Value && SamplingConfirmation?.Ds?.[0]?.Value?.length > 0 ? SamplingConfirmation?.Ds?.[0]?.Value?.map((item: any) => item) : [],
        };
    }
}