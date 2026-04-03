import {
  IInvoiceGetDetailParams,
  ISakshamInvoiceHistoryRepository,
} from '../../repositories/ISakshamInvoiceHistoryRepository';
import {InvoiceGetDetailResponse} from '../../entities/SakshamCCDistributor/InvoiceGetDetailResponse.entities';

export class GetInvoiceHistoryDetailsUseCase {
  private readonly repository: ISakshamInvoiceHistoryRepository;

  constructor(repository: ISakshamInvoiceHistoryRepository) {
    this.repository = repository;
  }

  async execute(
    params: IInvoiceGetDetailParams,
  ): Promise<InvoiceGetDetailResponse> {
    return this.repository.InvoiceGetDetail(params);
  }
}
