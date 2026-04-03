import {
  IGetStockProductListParams,
  ISakshamCreateInvoiceRepository,
} from '../../repositories/ISakshamCreateInvoiceRepository';
import {StockProductListResponse} from '../../entities/SakshamCCDistributor/StockProductListResponse.entities';

export class GetStockProductListUseCase {
  private readonly sakshamCreateInvoiceRepository: ISakshamCreateInvoiceRepository;

  constructor(sakshamCreateInvoiceRepository: ISakshamCreateInvoiceRepository) {
    this.sakshamCreateInvoiceRepository = sakshamCreateInvoiceRepository;
  }

  async execute(
    params: IGetStockProductListParams,
  ): Promise<StockProductListResponse> {
    return this.sakshamCreateInvoiceRepository.GetStockProductList(params);
  }
}
