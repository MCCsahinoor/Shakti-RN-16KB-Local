import {
  ICCDistOrderEntryRepository,
  IProductGetParams,
} from '../../repositories/ICCDistOrderEntryRepository';

export class ProductGetUseCase {
  constructor(
    private readonly orderEntryRepository: ICCDistOrderEntryRepository,
  ) {
    this.orderEntryRepository = orderEntryRepository;
  }

  async execute(params: IProductGetParams): Promise<any> {
    return this.orderEntryRepository.ProductGet(params);
  }
}
