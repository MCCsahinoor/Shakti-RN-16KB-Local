import {VirtualOrgListResult} from '../../entities/AccountsWithBerger/VirtualOrgList';
import {
  IDeliveryLocationRepository,
  IGetVirtualOrgListParams,
} from '../../repositories/IDeliveryLocationRepository';

export class VirtualOrgListUseCase {
  private readonly deliveryLocationRepository: IDeliveryLocationRepository;

  constructor(deliveryLocationRepository: IDeliveryLocationRepository) {
    this.deliveryLocationRepository = deliveryLocationRepository;
  }

  async execute(
    params: IGetVirtualOrgListParams,
  ): Promise<VirtualOrgListResult> {
    return this.deliveryLocationRepository.GetVirtualOrgList(params);
  }
}
