import {
  ISakshamCreateInvoiceRepository,
  IShadeListParams,
} from '../../repositories/ISakshamCreateInvoiceRepository';
import {StockShadeListResponse} from '../../entities/SakshamCCDistributor/StockShadeListResponse.entities';

export class GetStockShdListMultipleProductsUseCase {
  private readonly repository: ISakshamCreateInvoiceRepository;

  constructor(repository: ISakshamCreateInvoiceRepository) {
    this.repository = repository;
  }

  async execute(params: IShadeListParams): Promise<StockShadeListResponse> {
    return this.repository.GetStockShdListMultipleProducts(params);
  }
}
