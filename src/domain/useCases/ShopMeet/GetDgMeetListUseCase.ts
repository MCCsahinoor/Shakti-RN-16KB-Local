import {ShopMeetRepository} from '../../../infrastructure/repositories/ShopMeet/ShopMeetRepository';
import {
  IGetDGMeetListParams,
  IShopMeetRepository,
} from '../../repositories/IShopMeetRepository';

export class GetDgMeetListUseCase {
  private shopMeetRepository: IShopMeetRepository;
  constructor(shopMeetRepository: IShopMeetRepository) {
    this.shopMeetRepository = shopMeetRepository;
  }

  async execute(params: IGetDGMeetListParams): Promise<any> {
    return this.shopMeetRepository.getDGMeetList(params);
  }
}
