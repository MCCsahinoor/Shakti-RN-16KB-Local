import { I_Get_Material_Req_Group_List_Req, I_Get_Material_Req_Group_List_Response, I_IdeaLeadRepository } from "../../repositories/IIdeaLeadRepository";

export class GetMaterialReqGroupUseCase {
    constructor(private readonly detailsData: I_IdeaLeadRepository) { }

    async execute(data: I_Get_Material_Req_Group_List_Req): Promise<I_Get_Material_Req_Group_List_Response> {
        return await this.detailsData.GetMaterialReqGroupList(data);
    }
}