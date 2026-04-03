import {ShopMeetRepository} from '../../../infrastructure/repositories/ShopMeet/ShopMeetRepository';
import {
  IGetDGMeetDetailParams,
  IShopMeetRepository,
} from '../../repositories/IShopMeetRepository';

export class GetDGMeetDetailUseCase {
  private shopMeetRepository: IShopMeetRepository;
  constructor(shopMeetRepository: IShopMeetRepository) {
    this.shopMeetRepository = shopMeetRepository;
  }

  async execute(params: IGetDGMeetDetailParams): Promise<any> {
    return this.shopMeetRepository.getDGMeetDetail(params);
  }
}
