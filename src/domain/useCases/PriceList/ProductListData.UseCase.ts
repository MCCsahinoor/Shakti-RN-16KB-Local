import { PriceListRepository } from "../../../infrastructure/repositories/PriceList/PriceListRespository";
import { I_ProductData_List_Request } from "../../repositories/IPriceList.repositories";



export class GetProductListDataUseCase {
    constructor(private readonly ProductDataList: PriceListRepository) { }
    async execute(productlistdata: I_ProductData_List_Request): Promise<any> {
        return await this.ProductDataList.getStockProductDataList(productlistdata);
    }
}