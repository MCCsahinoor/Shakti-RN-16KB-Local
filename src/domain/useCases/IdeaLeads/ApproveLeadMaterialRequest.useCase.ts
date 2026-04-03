import { I_Approve_Lead_Material_Request, I_Approve_Lead_Material_Request_Response, I_IdeaLeadRepository } from "../../repositories/IIdeaLeadRepository";


export class ApproveLeadMaterialRequestUseCase {
    constructor(private readonly LeadlistData: I_IdeaLeadRepository) {
        this.LeadlistData = LeadlistData;
    }

    async execute(leadData: I_Approve_Lead_Material_Request): Promise<I_Approve_Lead_Material_Request_Response> {
        return await this.LeadlistData.ApproveLeadMaterialRequest(leadData);
    }
}