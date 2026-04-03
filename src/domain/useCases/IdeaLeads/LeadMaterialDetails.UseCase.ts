import { I_Get_Lead_Material_Dtls_Request, I_Get_Lead_Material_Dtls_Res, I_IdeaLeadRepository } from "../../repositories/IIdeaLeadRepository";

export class LeadMaterialDetailsUseCase {
    constructor(private readonly detailsData: I_IdeaLeadRepository) { }

    async execute(data: I_Get_Lead_Material_Dtls_Request): Promise<I_Get_Lead_Material_Dtls_Res> {
        return await this.detailsData.GetLeadMaterialDtls(data);
    }
}