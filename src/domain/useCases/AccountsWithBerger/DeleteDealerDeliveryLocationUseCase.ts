import {
  IDeleteDealerDeliveryLocationParams,
  IDeliveryLocationRepository,
} from '../../repositories/IDeliveryLocationRepository';

export class DeleteDealerDeliveryLocationUseCase {
  private readonly deliveryLocationRepository: IDeliveryLocationRepository;

  constructor(deliveryLocationRepository: IDeliveryLocationRepository) {
    this.deliveryLocationRepository = deliveryLocationRepository;
  }

  async execute(params: IDeleteDealerDeliveryLocationParams): Promise<any> {
    return this.deliveryLocationRepository.DeleteDealerDeliveryLocation(params);
  }
}
