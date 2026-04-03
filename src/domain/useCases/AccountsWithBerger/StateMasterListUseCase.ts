import {StateMasterListResult} from '../../entities/AccountsWithBerger/StateMasterList';
import {IDeliveryLocationRepository} from '../../repositories/IDeliveryLocationRepository';

export class StateMasterListUseCase {
  private readonly deliveryLocationRepository: IDeliveryLocationRepository;

  constructor(deliveryLocationRepository: IDeliveryLocationRepository) {
    this.deliveryLocationRepository = deliveryLocationRepository;
  }

  async execute(): Promise<StateMasterListResult> {
    return this.deliveryLocationRepository.GetStateMasterList();
  }
}
