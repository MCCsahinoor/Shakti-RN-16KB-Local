import {
  ICCDistOrderEntryRepository,
  IOrderConfirmationParams,
} from '../../repositories/ICCDistOrderEntryRepository';

export class OrderConfirmationUseCase {
  constructor(
    private readonly orderEntryRepository: ICCDistOrderEntryRepository,
  ) {
    this.orderEntryRepository = orderEntryRepository;
  }

  async execute(params: IOrderConfirmationParams): Promise<any> {
    return this.orderEntryRepository.OrderConfirmation(params);
  }
}
