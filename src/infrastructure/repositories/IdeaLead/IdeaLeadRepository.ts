import { GetIdeaLeadListData } from "../../../domain/entities/IdeaLeads/GetIdeaLeadListData";
import { GetLeadMaterialListData } from "../../../domain/entities/IdeaLeads/GetLeadMaterialListData.entities";
import { LeadMaterialPackSizeData } from "../../../domain/entities/IdeaLeads/LeadMaterialPackSize.entities";
import { LeadMaterialProductEntities } from "../../../domain/entities/IdeaLeads/LeadMaterialProduct.entities";
import { MaterialReqCategoryListEntities } from "../../../domain/entities/IdeaLeads/MaterialReqCategoryList.entities";
import { MaterialReqGroupListEntities } from "../../../domain/entities/IdeaLeads/MaterialReqGroupList.entities";
import { MaterialReqPackListEntities } from "../../../domain/entities/IdeaLeads/MaterialReqPackList.entities";
import { I_Approve_Lead_Material_Request, I_Approve_Lead_Material_Request_Response, I_Get_Idea_Lead_List_Request, I_Get_Lead_Material_Dtls_Request, I_Get_Lead_Material_Dtls_Res, I_Get_Lead_Material_List_Request, I_Get_Lead_Material_List_Response, I_Get_Material_Req_Category_List_Response, I_Get_Material_Req_Group_List_Req, I_Get_Material_Req_Group_List_Response, I_Get_Material_Req_Pack_List_Req, I_Get_Material_Req_Pack_List_Response, I_IdeaLeadRepository } from "../../../domain/repositories/IIdeaLeadRepository";
import { ALL_ENDPOINTS } from "../../adopter/Endpoints/endpoint";
import { PrivateHTTP } from "../../adopter/http/PrivateHttp";
import { I_Get_Lead_Material_Dtls_Response, I_Lead_Material_List } from "./IdeaLeadRepository.interface";

export class IdeaLeadRepository implements I_IdeaLeadRepository {

    private readonly privateHttp: PrivateHTTP;

    constructor() {
        this.privateHttp = new PrivateHTTP({ allowHeaders: true });
    }

    async GetIdeaLeadList(ideaLeadListData: I_Get_Idea_Lead_List_Request): Promise<any> {
        const res = await this.privateHttp.get<any>(ALL_ENDPOINTS.GetIdeaLeadList, { params: ideaLeadListData });
        const IdeaLeadListData = res.data && res.data.Ds && res.data.Ds[0] && res.data.Ds[0].Value ? res.data.Ds[0].Value : [];
        return {
            data: IdeaLeadListData.map((item: any) => new GetIdeaLeadListData(item)),
        };
    }

    async GetLeadMaterialList(ideaLeadListData: I_Get_Lead_Material_List_Request): Promise<any> {
        const res = await this.privateHttp.get<I_Lead_Material_List>(ALL_ENDPOINTS.GetLeadMaterialList, { params: ideaLeadListData });
        const mainData = res.data;
        return {
            NoOfRecord: mainData?.NoOfRecord || 0,
            Msg: mainData?.Msg?.en ?? '',
            isValideUser: mainData?.UserValid?.ValidUserYN ?? '',
            data: mainData?.Ds?.[0] && mainData?.Ds?.[0]?.Value && mainData?.Ds?.[0]?.Value?.length > 0 ? mainData?.Ds?.[0]?.Value?.map((item: any) => new GetLeadMaterialListData(item)) : [],
        };
    }

    async GetLeadMaterialDtls(ideaLeadListData: I_Get_Lead_Material_Dtls_Request): Promise<I_Get_Lead_Material_Dtls_Res> {
        const res = await this.privateHttp.get<I_Get_Lead_Material_Dtls_Response>(ALL_ENDPOINTS.GetLeadMaterialDtls, { params: ideaLeadListData });
        const mainData = res.data;
        return {
            NoOfRecord: mainData?.NoOfRecord || 0,
            Msg: mainData?.Msg?.en ?? '',
            isValideUser: mainData?.UserValid?.ValidUserYN ?? '',
            MRPackSize: mainData?.Ds?.[1]?.Value && mainData?.Ds?.[1]?.Value?.length > 0 ?
                mainData?.Ds?.[1]?.Value?.map((item: any) => new LeadMaterialPackSizeData(item)) : [],
            MRProductDetails: mainData?.Ds?.[0]?.Value && mainData?.Ds?.[0]?.Value?.length > 0 ?
                mainData?.Ds?.[0]?.Value?.map((item: any) => new LeadMaterialProductEntities(item)) : [],
        };
    }

    async ApproveLeadMaterialRequest(data: I_Approve_Lead_Material_Request): Promise<I_Approve_Lead_Material_Request_Response> {
        const res = await this.privateHttp.get<any>(ALL_ENDPOINTS.ApproveLeadMaterialReq, { params: data });
        const mainData = res.data;
        return {
            NoOfRecord: mainData?.NoOfRecord || 0,
            Msg: mainData?.Msg?.en ?? '',
            isValideUser: mainData?.UserValid?.ValidUserYN,
        };
    }


    async GetMaterialReqCategoryList(): Promise<I_Get_Material_Req_Category_List_Response> {
        const res = await this.privateHttp.get<any>(ALL_ENDPOINTS.GetMaterialReqCategoryList);
        const mainData = res.data;
        return {
            NoOfRecord: mainData?.NoOfRecord || 0,
            Msg: mainData?.Msg?.en ?? '',
            isValideUser: mainData?.UserValid?.ValidUserYN ?? '',
            data: mainData?.Ds?.[0]?.Value && mainData?.Ds?.[0]?.Value?.length > 0 ?
                mainData?.Ds?.[0]?.Value?.map((item: any) => new MaterialReqCategoryListEntities(item)) : [],
        };
    }

    async GetMaterialReqGroupList(data: I_Get_Material_Req_Group_List_Req): Promise<I_Get_Material_Req_Group_List_Response> {
        const res = await this.privateHttp.get<any>(ALL_ENDPOINTS.GetMaterialReqGroupList, { params: data });
        const mainData = res.data;
        return {
            NoOfRecord: mainData?.NoOfRecord || 0,
            Msg: mainData?.Msg?.en ?? '',
            isValideUser: mainData?.UserValid?.ValidUserYN ?? '',
            data: mainData?.Ds?.[0]?.Value && mainData?.Ds?.[0]?.Value?.length > 0 ?
                mainData?.Ds?.[0]?.Value?.map((item: any) => new MaterialReqGroupListEntities(item)) : [],
        };
    }

    async GetMaterialReqPackList(data: I_Get_Material_Req_Pack_List_Req): Promise<I_Get_Material_Req_Pack_List_Response> {
        const res = await this.privateHttp.get<any>(ALL_ENDPOINTS.GetMaterialReqPackList, { params: data });
        const mainData = res.data;
        return {
            NoOfRecord: mainData?.NoOfRecord || 0,
            Msg: mainData?.Msg?.en ?? '',
            isValideUser: mainData?.UserValid?.ValidUserYN ?? '',
            data: mainData?.Ds?.[0]?.Value && mainData?.Ds?.[0]?.Value?.length > 0 ?
                mainData?.Ds?.[0]?.Value?.map((item: any) => new MaterialReqPackListEntities(item)) : [],
        };
    }
}
