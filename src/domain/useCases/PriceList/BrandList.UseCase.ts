import {PriceListRepository} from '../../../infrastructure/repositories/PriceList/PriceListRespository';
import {I_Brand_List_Request} from '../../repositories/IPriceList.repositories';

export class GetBrandListUseCase {
  constructor(private readonly BrandList: PriceListRepository) {}
  async execute(branddata: I_Brand_List_Request): Promise<any> {
    return await this.BrandList.getBrandList(branddata);
  }
}
