import {
  IGetStockBrandListParams,
  ISakshamCreateInvoiceRepository,
} from '../../repositories/ISakshamCreateInvoiceRepository';
import {StockBrandListResponse} from '../../entities/SakshamCCDistributor/StockBrandListResponse.entities';

export class GetStockBrandListUseCase {
  private readonly sakshamCreateInvoiceRepository: ISakshamCreateInvoiceRepository;

  constructor(sakshamCreateInvoiceRepository: ISakshamCreateInvoiceRepository) {
    this.sakshamCreateInvoiceRepository = sakshamCreateInvoiceRepository;
  }

  async execute(
    params: IGetStockBrandListParams,
  ): Promise<StockBrandListResponse> {
    return this.sakshamCreateInvoiceRepository.GetStockBrandList(params);
  }
}
