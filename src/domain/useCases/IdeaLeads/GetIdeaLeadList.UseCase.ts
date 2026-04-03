import { I_Get_Idea_Lead_List_Request, I_IdeaLeadRepository } from "../../repositories/IIdeaLeadRepository";

export class GetIdeaLeadListUseCase {
    constructor(private readonly LeadlistData: I_IdeaLeadRepository) { }
    async execute(leadData: I_Get_Idea_Lead_List_Request): Promise<any> {
        return await this.LeadlistData.GetIdeaLeadList(leadData);
    }
}