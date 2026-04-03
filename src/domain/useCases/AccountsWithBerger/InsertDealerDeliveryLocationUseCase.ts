import {
  IDeliveryLocationRepository,
  IInsertDealerDeliveryLocationAddressDetails_Vr1Params,
} from '../../repositories/IDeliveryLocationRepository';

export class InsertDealerDeliveryLocationUseCase {
  private readonly deliveryLocationRepository: IDeliveryLocationRepository;

  constructor(deliveryLocationRepository: IDeliveryLocationRepository) {
    this.deliveryLocationRepository = deliveryLocationRepository;
  }

  async execute(
    params: IInsertDealerDeliveryLocationAddressDetails_Vr1Params,
  ): Promise<any> {
    return this.deliveryLocationRepository.InsertDealerDeliveryLocationAddressDetails_Vr1(
      params,
    );
  }
}
