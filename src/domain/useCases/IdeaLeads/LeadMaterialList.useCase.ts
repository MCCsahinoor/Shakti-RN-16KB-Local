import { I_Get_Lead_Material_List_Request, I_Get_Lead_Material_List_Response, I_IdeaLeadRepository } from "../../repositories/IIdeaLeadRepository";

export class LeadMaterialListUseCase {
    constructor(private readonly LeadlistData: I_IdeaLeadRepository) { }

    async execute(data: I_Get_Lead_Material_List_Request): Promise<I_Get_Lead_Material_List_Response> {
        return await this.LeadlistData.GetLeadMaterialList(data);
    }
}