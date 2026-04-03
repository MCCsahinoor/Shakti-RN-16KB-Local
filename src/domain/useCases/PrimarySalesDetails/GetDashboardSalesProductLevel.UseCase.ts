import { I_Get_Dashboard_Sales_Product_Level_Request, IPrimarySalesDetailsRepository } from "../../repositories/IPrimarySalesDetails";
export class GetDashboardSalesProductLevelUseCase {
    constructor(private readonly GetDashboardSalesProductLevelData: IPrimarySalesDetailsRepository) { }
    async execute(GetDashboardSalesProductLevelDataData: I_Get_Dashboard_Sales_Product_Level_Request): Promise<any> {
        return await this.GetDashboardSalesProductLevelData.GetDashboardSalesProductLevel(GetDashboardSalesProductLevelDataData);
    }
}