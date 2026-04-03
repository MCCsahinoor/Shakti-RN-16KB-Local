import {
  ICCDistOrderEntryRepository,
  IOrderEntryGetDetailParams,
} from '../../repositories/ICCDistOrderEntryRepository';

export class OrderEntryGetDetailUseCase {
  constructor(
    private readonly orderEntryRepository: ICCDistOrderEntryRepository,
  ) {
    this.orderEntryRepository = orderEntryRepository;
  }

  async execute(params: IOrderEntryGetDetailParams): Promise<any> {
    return this.orderEntryRepository.OrderEntryGetDetail(params);
  }
}
