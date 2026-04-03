import {
  ICCDistOrderEntryRepository,
  IProductBrandGetParams,
} from '../../repositories/ICCDistOrderEntryRepository';

export class ProductBrandGetUseCase {
  constructor(
    private readonly orderEntryRepository: ICCDistOrderEntryRepository,
  ) {
    this.orderEntryRepository = orderEntryRepository;
  }

  async execute(params: IProductBrandGetParams): Promise<any> {
    return this.orderEntryRepository.ProductBrandGet(params);
  }
}
