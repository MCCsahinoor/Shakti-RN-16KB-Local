import { PriceListRepository } from "../../../infrastructure/repositories/PriceList/PriceListRespository";
import { I_Product_List_Request } from "../../repositories/IPriceList.repositories";



export class GetProductListUseCase {
    constructor(private readonly ProductList: PriceListRepository) { }
    async execute(data: I_Product_List_Request): Promise<any> {
        return await this.ProductList.getProductList(data);
    }
}

