import { I_Get_Site_Mapping_Dealer_Approval_List_Request, ISiteMaterialApprovalRepository } from "../../repositories/ISiteMaterialApprovalRepository";

export class GetSiteMappingDealerApprovalListUseCase {
    constructor(private readonly SiteMaterialApprovalList: ISiteMaterialApprovalRepository) { }
    async execute(data: I_Get_Site_Mapping_Dealer_Approval_List_Request): Promise<any> {
        return await this.SiteMaterialApprovalList.GetSiteMappingDealerApprovalList(data);
    }
}