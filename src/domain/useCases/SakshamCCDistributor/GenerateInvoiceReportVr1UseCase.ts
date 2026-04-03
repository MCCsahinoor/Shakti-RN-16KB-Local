import {
  IGenerateInvoiceReportVr1Params,
  ISakshamInvoiceHistoryRepository,
} from '../../repositories/ISakshamInvoiceHistoryRepository';

export class GenerateInvoiceReportVr1UseCase {
  private readonly repository: ISakshamInvoiceHistoryRepository;

  constructor(repository: ISakshamInvoiceHistoryRepository) {
    this.repository = repository;
  }

  async execute(params: IGenerateInvoiceReportVr1Params): Promise<any> {
    return this.repository.GenerateInvoiceReportVr1(params);
  }
}
