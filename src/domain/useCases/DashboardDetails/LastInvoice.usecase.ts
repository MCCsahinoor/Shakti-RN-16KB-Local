import { DashboardSalesTrxListResponse } from '../../entities/DashboardDetails/DashboardSalesTrxListResponse';
import { I_Get_Dashboard_Sales_Trx_List_Request, ILastInvoiceRepository } from '../../repositories/ILastInvoiceRepository';

export class GetDashboardSalesTrxListUseCase {
    private readonly dashboardSalesTrxListRepository: ILastInvoiceRepository;

    constructor(dashboardSalesTrxListRepository: ILastInvoiceRepository) {
        this.dashboardSalesTrxListRepository = dashboardSalesTrxListRepository;
    }

    async execute(
        credentials: I_Get_Dashboard_Sales_Trx_List_Request,
    ): Promise<DashboardSalesTrxListResponse> {
        return this.dashboardSalesTrxListRepository.GetDashboardSalesTrxList(credentials);
    }
}
