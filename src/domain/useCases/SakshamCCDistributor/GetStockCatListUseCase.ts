import {StockCatListResponse} from '../../entities/SakshamCCDistributor/StockCatListResponse.entities';
import {ISakshamCreateInvoiceRepository} from '../../repositories/ISakshamCreateInvoiceRepository';

export class GetStockCatListUseCase {
  constructor(private readonly repository: ISakshamCreateInvoiceRepository) {
    this.repository = repository;
  }

  async execute(): Promise<StockCatListResponse> {
    return this.repository.GetStockCatList();
  }
}
