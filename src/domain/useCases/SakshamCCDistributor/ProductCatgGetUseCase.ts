import {
  ICCDistOrderEntryRepository,
  IProductCatgGetParams,
} from '../../repositories/ICCDistOrderEntryRepository';
import {CCDistProductCatgResponse} from '../../entities/SakshamCCDistributor/CCDistProductCatgResponse.entities';

export class ProductCatgGetUseCase {
  constructor(
    private readonly orderEntryRepository: ICCDistOrderEntryRepository,
  ) {
    this.orderEntryRepository = orderEntryRepository;
  }

  async execute(
    params: IProductCatgGetParams,
  ): Promise<CCDistProductCatgResponse> {
    return this.orderEntryRepository.ProductCatgGet(params);
  }
}
