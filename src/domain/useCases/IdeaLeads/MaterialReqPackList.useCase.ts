import { I_Get_Material_Req_Pack_List_Req, I_Get_Material_Req_Pack_List_Response, I_IdeaLeadRepository } from "../../repositories/IIdeaLeadRepository";

export class GetMaterialReqPackListUseCase {
    constructor(private readonly PackLisData: I_IdeaLeadRepository) { }

    async execute(data: I_Get_Material_Req_Pack_List_Req): Promise<I_Get_Material_Req_Pack_List_Response> {
        return await this.PackLisData.GetMaterialReqPackList(data);
    }
}