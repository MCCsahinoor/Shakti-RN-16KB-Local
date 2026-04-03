import {ShopMeetRepository} from '../../../infrastructure/repositories/ShopMeet/ShopMeetRepository';
import {
  IFocConfirmationParams,
  IShopMeetRepository,
} from '../../repositories/IShopMeetRepository';

export class FOCConfirmationUseCase {
  private shopMeetRepository: IShopMeetRepository;
  constructor(shopMeetRepository: IShopMeetRepository) {
    this.shopMeetRepository = shopMeetRepository;
  }

  async execute(params: IFocConfirmationParams): Promise<any> {
    return this.shopMeetRepository.fOCConfirmation(params);
  }
}
