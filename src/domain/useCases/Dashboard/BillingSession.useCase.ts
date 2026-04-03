import { IBillingSessionDataResponse, IDashboardRepository } from "../../repositories/IDashboardRepository";

export class BillingSessionUseCase {
    constructor(private readonly dashboardRepository: IDashboardRepository) { }

    async execute(credentials: any): Promise<IBillingSessionDataResponse> {
        return await this.dashboardRepository.BillingSession(credentials);
    }
} 