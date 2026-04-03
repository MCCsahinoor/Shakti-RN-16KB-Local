import {
  IGetDealerGrossReconStatementdataParams,
  IReconciliationSuiteRepository,
} from '../../repositories/IReconciliationSuiteRepository';

export class DealerGrossReconStatementUseCase {
  private readonly repository: IReconciliationSuiteRepository;

  constructor(repository: IReconciliationSuiteRepository) {
    this.repository = repository;
  }

  async execute(params: IGetDealerGrossReconStatementdataParams): Promise<any> {
    return this.repository.getDealerGrossReconStatementPDF(params);
  }
}
