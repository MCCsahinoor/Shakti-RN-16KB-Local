import { I_Get_Dashboard_Sales_Invoice_Level_Request, IPrimarySalesDetailsRepository } from "../../repositories/IPrimarySalesDetails";
export class GetDashboardSalesInvoiceLevelUseCase {
    constructor(private readonly GetDashboardSalesInvoiceLevelData: IPrimarySalesDetailsRepository) { }
    async execute(GetDashboardSalesInvoiceLevelDataData: I_Get_Dashboard_Sales_Invoice_Level_Request): Promise<any> {
        return await this.GetDashboardSalesInvoiceLevelData.GetDashboardSalesInvoiceLevel(GetDashboardSalesInvoiceLevelDataData);
    }
}