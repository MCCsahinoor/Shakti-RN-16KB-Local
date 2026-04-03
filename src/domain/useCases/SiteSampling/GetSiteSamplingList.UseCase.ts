import { I_Get_Site_Sampling_List_Request, I_Get_Site_Sampling_List_Response, I_SiteSamplingRepository } from "../../repositories/ISiteSamplingRepository";

export class GetSiteSamplingListUseCase {
    constructor(private readonly SiteSamplingListData: I_SiteSamplingRepository) { }

    async execute(data: I_Get_Site_Sampling_List_Request): Promise<I_Get_Site_Sampling_List_Response> {
        return await this.SiteSamplingListData.GetSamplingList(data);
    }
}