import { GetMappingValueApprovalLovDtlsData } from "../../../domain/entities/SiteMaterialApproval/GetMappingValueApprovalLovDtlsData";
import { GetSiteMappingDealerApprovalData } from "../../../domain/entities/SiteMaterialApproval/GetSiteMappingDealerApprovalData";
import { I_Get_Site_Mapping_Dealer_Approval_List_Request, I_Update_Stite_Material_Val_Approve_Reject_Request, I_Update_Stite_Material_Val_Approve_Reject_Response, ISiteMaterialApprovalRepository } from "../../../domain/repositories/ISiteMaterialApprovalRepository";
import { ALL_ENDPOINTS } from "../../adopter/Endpoints/endpoint";
import { PrivateHTTP } from "../../adopter/http/PrivateHttp";
import { I_Update_Stite_Material_Val_Approve_Reject } from "./SiteMaterialApprovalRepositoryInterface";

export class SiteMaterialApprovalRepository implements ISiteMaterialApprovalRepository {
    private readonly privateHttp: PrivateHTTP;
    constructor() {
        this.privateHttp = new PrivateHTTP({ allowHeaders: true });
    }
    async GetSiteMappingDealerApprovalList(
        credentials: I_Get_Site_Mapping_Dealer_Approval_List_Request
    ): Promise<any> {
        const res = await this.privateHttp.post<any>(
            ALL_ENDPOINTS.GetSiteMappingDealerApprovalList,
            null,
            { params: credentials }
        );
        let rawData = res.data.Ds;
        let SiteMappingDealerApprovalList: any[] = [];

        if (typeof rawData === "string") {
            try {
                const parsed = JSON.parse(rawData);
                if (Array.isArray(parsed)) {
                    SiteMappingDealerApprovalList = parsed;
                }
            } catch (e) {
            }
        } else if (Array.isArray(rawData)) {
            SiteMappingDealerApprovalList = rawData;
        }

        return {
            data: SiteMappingDealerApprovalList.map(
                (item: any) => new GetSiteMappingDealerApprovalData(item)
            ),
        };
    }


    async UpdateStiteMaterialValApproveReject(
        credentials: I_Update_Stite_Material_Val_Approve_Reject_Request
    ): Promise<I_Update_Stite_Material_Val_Approve_Reject_Response> {
        const res = await this.privateHttp.post<I_Update_Stite_Material_Val_Approve_Reject>(
            ALL_ENDPOINTS.UpdateStiteMaterialValApproveReject,
            null,
            {
                params: credentials,
            }
        );
        const mainData = res.data;
        return {
            NoOfRecord: mainData?.NoOfRecord ?? 0,
            Msg: mainData?.Msg?.en ?? '',
            ValidUserYN: mainData?.UserValid?.ValidUserYN ?? '',
            data: mainData?.Ds ?? null
        };
    }

    async GetMappingValueApprovalLovDtls(): Promise<any> {
        const res = await this.privateHttp.post<any>(
            ALL_ENDPOINTS.GetMappingValueApprovalLovDtls,
            null,
            {

            }
        );
        const lovData = res.data.Ds || [];
        return {
            data: lovData.map((item: any) => new GetMappingValueApprovalLovDtlsData(item)),
        };
    }




}
