import {
  ICCDistOrderEntryRepository,
  IOrderInsertByDistributorParams,
} from '../../repositories/ICCDistOrderEntryRepository';

export class OrderInsertByDistributorUseCase {
  constructor(
    private readonly orderEntryRepository: ICCDistOrderEntryRepository,
  ) {
    this.orderEntryRepository = orderEntryRepository;
  }

  async execute(params: IOrderInsertByDistributorParams): Promise<any> {
    return this.orderEntryRepository.OrderInsertByDistributor(params);
  }
}
