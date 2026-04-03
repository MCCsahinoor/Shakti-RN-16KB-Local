import {
  IDeliveryLocationRepository,
  IGetAddressDetailsAgainstBillToParams,
} from '../../repositories/IDeliveryLocationRepository';

export class AddressDetailsAgainstBillToUseCase {
  constructor(
    private readonly addressDetailsAgainstBillToRepository: IDeliveryLocationRepository,
  ) {}

  async execute(params: IGetAddressDetailsAgainstBillToParams): Promise<any> {
    return this.addressDetailsAgainstBillToRepository.GetAddressDetailsAgainstBillTo(
      params,
    );
  }
}
