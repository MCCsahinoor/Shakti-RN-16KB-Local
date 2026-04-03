import { I_Get_Lead_Material_List_Request, I_Get_Lead_Material_List_Response, I_Get_Material_Req_Category_List_Response, I_IdeaLeadRepository } from "../../repositories/IIdeaLeadRepository";

export class GetMaterialReqCategoryListUseCase {
    constructor(private readonly LeadlistData: I_IdeaLeadRepository) { }

    async execute(): Promise<I_Get_Material_Req_Category_List_Response> {
        return await this.LeadlistData.GetMaterialReqCategoryList();
    }
}