import { I_Get_Site_Sampling_Dtls_Request, I_Get_Site_Sampling_Dtls_Response, I_SiteSamplingRepository } from "../../repositories/ISiteSamplingRepository";

export class GetSiteSamplingDetailUseCase {
    constructor(private readonly SiteSamplingDetailData: I_SiteSamplingRepository) { }

    async execute(data: I_Get_Site_Sampling_Dtls_Request): Promise<I_Get_Site_Sampling_Dtls_Response> {
        return await this.SiteSamplingDetailData.GetSiteSamplingDtls(data);
    }
}