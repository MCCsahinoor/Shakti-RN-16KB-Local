



import { DepotStockRepository } from '../../../infrastructure/repositories/DepotStock/DepotStockRepository';
import {PriceListRepository} from '../../../infrastructure/repositories/PriceList/PriceListRespository';
import { I_DepotStock_Product_Request } from '../../repositories/IDepotStockRepository';


export class GetDepotStockProductUseCase {
  constructor(private readonly ProductList: DepotStockRepository) {}
  async execute(data: I_DepotStock_Product_Request): Promise<any> {
    return await this.ProductList.getDepotStockProductList(data);
  }
}