import { IDashboardRepository, IDashboardSalesSummaryCredentials, IDashboardSalesSummaryData } from "../../repositories/IDashboardRepository";

export class TopFiveDataUseCase {
    constructor(private readonly dashboardRepository: IDashboardRepository) { }

    async execute(credentials: any): Promise<any> {
        return await this.dashboardRepository.GetDashboardCardData(credentials);
    }
} 