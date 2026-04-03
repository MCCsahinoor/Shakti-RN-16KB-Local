import { I_Get_Dashboard_Sales_Request, IPrimarySalesDetailsRepository } from "../../repositories/IPrimarySalesDetails";
export class GetDashboardSalesUseCase {
    constructor(private readonly GetDashboardSalesata: IPrimarySalesDetailsRepository) { }
    async execute(GetDashboardSalesData: I_Get_Dashboard_Sales_Request): Promise<any> {
        return await this.GetDashboardSalesata.GetDashboardSales(GetDashboardSalesData);
    }
}