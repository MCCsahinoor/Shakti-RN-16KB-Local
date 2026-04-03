


import { PriceListRepository } from "../../../infrastructure/repositories/PriceList/PriceListRespository";
import { I_SKU_List_Request, I_StockShade_List_Request } from "../../repositories/IPriceList.repositories";



export class GetSKUListUseCase {
    constructor(private readonly SkuData: PriceListRepository) { }
    async execute(skulistdata: I_SKU_List_Request): Promise<any> {
        return await this.SkuData.getSkuList(skulistdata);
    }
}