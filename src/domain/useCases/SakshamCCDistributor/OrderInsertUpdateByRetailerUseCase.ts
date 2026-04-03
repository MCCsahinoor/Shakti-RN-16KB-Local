import {
  ICCDistOrderEntryRepository,
  IOrderInsertUpdateByRetailerParams,
} from '../../repositories/ICCDistOrderEntryRepository';

export class OrderInsertUpdateByRetailerUseCase {
  constructor(
    private readonly orderEntryRepository: ICCDistOrderEntryRepository,
  ) {
    this.orderEntryRepository = orderEntryRepository;
  }

  async execute(params: IOrderInsertUpdateByRetailerParams): Promise<any> {
    return this.orderEntryRepository.OrderInsertUpdateByRetailer(params);
  }
}
