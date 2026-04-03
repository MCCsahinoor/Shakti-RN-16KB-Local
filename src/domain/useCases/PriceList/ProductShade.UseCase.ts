import {PriceListRepository} from '../../../infrastructure/repositories/PriceList/PriceListRespository';
import {I_Product_Shade_List_Request} from '../../repositories/IPriceList.repositories';

export class GetProductShadeUseCase {
  constructor(private readonly ProductList: PriceListRepository) {}
  async execute(shdata: I_Product_Shade_List_Request): Promise<any> {
    return await this.ProductList.getProductShadeList(shdata);
  }
}
