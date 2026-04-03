import { IDashboardRepository, ISecondarySalesData } from '../../repositories/IDashboardRepository';

export class SalesInvoiceItemLevelUseCase {
    constructor(private readonly dashboardRepository: IDashboardRepository) { }

    async execute(credentials: any): Promise<any> {
        return await this.dashboardRepository.GetDashboardSalesInvoiceItemLevel(credentials);
    }
} 