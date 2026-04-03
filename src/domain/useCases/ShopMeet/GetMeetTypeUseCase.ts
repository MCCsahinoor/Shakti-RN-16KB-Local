import {ShopMeetRepository} from '../../../infrastructure/repositories/ShopMeet/ShopMeetRepository';
import {IShopMeetRepository} from '../../repositories/IShopMeetRepository';

export class GetMeetTypeUseCase {
  private shopMeetRepository: IShopMeetRepository;
  constructor(shopMeetRepository: IShopMeetRepository) {
    this.shopMeetRepository = shopMeetRepository;
  }

  async execute(): Promise<any> {
    return this.shopMeetRepository.getMeetLov();
  }
}
