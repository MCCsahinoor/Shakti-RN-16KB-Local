import {
  ICCDistOrderEntryRepository,
  IOrderEntryGetListParams,
} from '../../repositories/ICCDistOrderEntryRepository';

export class OrderEntryGetListUseCase {
  constructor(
    private readonly orderEntryRepository: ICCDistOrderEntryRepository,
  ) {
    this.orderEntryRepository = orderEntryRepository;
  }

  async execute(params: IOrderEntryGetListParams): Promise<any> {
    return this.orderEntryRepository.OrderEntryGetList(params);
  }
}
