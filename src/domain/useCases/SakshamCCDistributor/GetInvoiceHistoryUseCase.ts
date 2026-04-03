import {
  IGetInvoiceHistoryParams,
  ISakshamInvoiceHistoryRepository,
} from '../../repositories/ISakshamInvoiceHistoryRepository';
import {InvoiceHistoryResponse} from '../../entities/SakshamCCDistributor/InvoiceHistory.entities';

export class GetInvoiceHistoryUseCase {
  private readonly repository: ISakshamInvoiceHistoryRepository;

  constructor(repository: ISakshamInvoiceHistoryRepository) {
    this.repository = repository;
  }

  async execute(
    params: IGetInvoiceHistoryParams,
  ): Promise<InvoiceHistoryResponse> {
    return this.repository.GetInvoiceHistory(params);
  }
}
