import { IDashboardRepository, IDashboardSalesSummaryCredentials, IDashboardSalesSummaryData } from "../../repositories/IDashboardRepository";

export class DashboardSalesSummaryUseCase {
    constructor(private readonly dashboardRepository: IDashboardRepository) { }

    async execute(credentials: IDashboardSalesSummaryCredentials): Promise<IDashboardSalesSummaryData> {
        return await this.dashboardRepository.GetDashboardSalesSummary(credentials);
    }
} 