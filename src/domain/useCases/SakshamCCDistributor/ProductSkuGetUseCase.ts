import {
  ICCDistOrderEntryRepository,
  IProductSkuGetParams,
} from '../../repositories/ICCDistOrderEntryRepository';
import {CCDistProductSkuResponse} from '../../entities/SakshamCCDistributor/CCDistProductSkuResponse.entities';

export class ProductSkuGetUseCase {
  constructor(
    private readonly orderEntryRepository: ICCDistOrderEntryRepository,
  ) {
    this.orderEntryRepository = orderEntryRepository;
  }

  async execute(
    params: IProductSkuGetParams,
  ): Promise<CCDistProductSkuResponse> {
    return this.orderEntryRepository.ProductSkuGet(params);
  }
}
