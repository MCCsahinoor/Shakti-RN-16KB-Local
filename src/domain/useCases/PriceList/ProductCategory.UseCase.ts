import { PriceListRepository } from "../../../infrastructure/repositories/PriceList/PriceListRespository";

export class GetProductCategoryUseCase {
    constructor(private readonly ProductList: PriceListRepository) { }
    async execute(): Promise<any> {
        return await this.ProductList.getProductImageList();
    }
}