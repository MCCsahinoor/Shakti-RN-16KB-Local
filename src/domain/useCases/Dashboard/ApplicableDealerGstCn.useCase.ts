import { IApplicableDealerGstCnCredentials, IApplicableDealerGstCnDataResponse, IDashboardRepository } from "../../repositories/IDashboardRepository";

export class ApplicableDealerGstCnUseCase {
    constructor(private readonly dashboardRepository: IDashboardRepository) { }

    async execute(credentials: IApplicableDealerGstCnCredentials): Promise<IApplicableDealerGstCnDataResponse> {
        return await this.dashboardRepository.GetApplicableDealerGstCn(credentials);
    }
} 