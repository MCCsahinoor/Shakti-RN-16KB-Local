import { PriceListRepository } from "../../../infrastructure/repositories/PriceList/PriceListRespository";
import { I_StockShade_List_Request } from "../../repositories/IPriceList.repositories";



export class GetStockShadeListDataUseCase {
    constructor(private readonly StockShadeData: PriceListRepository) { }
    async execute(stockshlistdata: I_StockShade_List_Request): Promise<any> {
        return await this.StockShadeData.getStockShadeDataList(stockshlistdata);
    }
}