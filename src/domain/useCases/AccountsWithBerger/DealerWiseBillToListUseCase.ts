import {DealerWiseBillResult} from '../../entities/AccountsWithBerger/DealerWiseBillToList';
import {IDeliveryLocationRepository} from '../../repositories/IDeliveryLocationRepository';

export class DealerWiseBillToListUseCase {
  constructor(
    private readonly deliveryLocationRepository: IDeliveryLocationRepository,
  ) {}

  async execute(): Promise<DealerWiseBillResult> {
    return await this.deliveryLocationRepository.GetDealerWiseBillToList();
  }
}
