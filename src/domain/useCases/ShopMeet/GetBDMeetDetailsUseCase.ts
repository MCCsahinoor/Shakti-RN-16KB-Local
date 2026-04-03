import {
  IGetBDMeetDetailsParams,
  IShopMeetRepository,
} from '../../repositories/IShopMeetRepository';
import {BDMeetDetailsResponse} from '../../entities/ShopMeet/BDMeetDetailsResponse.entities';

export class GetBDMeetDetailsUseCase {
  private shopMeetRepository: IShopMeetRepository;
  constructor(shopMeetRepository: IShopMeetRepository) {
    this.shopMeetRepository = shopMeetRepository;
  }

  async execute(
    params: IGetBDMeetDetailsParams,
  ): Promise<BDMeetDetailsResponse> {
    return this.shopMeetRepository.getBDMeetDetails(params);
  }
}
