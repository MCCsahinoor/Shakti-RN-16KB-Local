import {IGetDealerSchemeReconStatementPDFParams} from '../../repositories/IReconciliationSuiteRepository';
import {IReconciliationSuiteRepository} from '../../repositories/IReconciliationSuiteRepository';

export class DealerSchemeReconStatementUseCase {
  private readonly repository: IReconciliationSuiteRepository;

  constructor(repository: IReconciliationSuiteRepository) {
    this.repository = repository;
  }

  async execute(params: IGetDealerSchemeReconStatementPDFParams): Promise<any> {
    return this.repository.GetDealerSchemeReconStatementPDF(params);
  }
}
