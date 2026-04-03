import { IDashboardRepository, IPrimarySalesGraphCredentials, IPrimarySalesGraphData } from "../../repositories/IDashboardRepository";

export class PrimarySalesGraphUseCase {
    constructor(private readonly dashboardRepository: IDashboardRepository) { }

    async execute(credentials: IPrimarySalesGraphCredentials): Promise<IPrimarySalesGraphData> {
        return await this.dashboardRepository.GetSalesGraphData(credentials);
    }
} 