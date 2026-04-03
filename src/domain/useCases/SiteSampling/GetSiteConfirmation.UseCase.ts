import { I_Get_Site_Confirmation_Request, I_Get_Site_Confirmation_Response, I_SiteSamplingRepository } from "../../repositories/ISiteSamplingRepository";

export class GetSiteConfirmationUseCase {
    constructor(private readonly SiteConfirmationData: I_SiteSamplingRepository) { }

    async execute(data: I_Get_Site_Confirmation_Request): Promise<I_Get_Site_Confirmation_Response> {
        return await this.SiteConfirmationData.GetSiteConfirmation(data);
    }
}