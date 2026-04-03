import {ISakshamCreateInvoiceRepository} from '../../repositories/ISakshamCreateInvoiceRepository';
import {ISKUMultipleSearchParams} from '../../repositories/ISakshamCreateInvoiceRepository';
import {SkuSearchResponse} from '../../entities/SakshamCCDistributor/SkuSearchResponse.entities';

export class SearchSKUMultipleParamsVr1UseCase {
  constructor(private readonly repository: ISakshamCreateInvoiceRepository) {}

  async execute(params: ISKUMultipleSearchParams): Promise<SkuSearchResponse> {
    return this.repository.SearchSKUMultipleParamsVr1(params);
  }
}
