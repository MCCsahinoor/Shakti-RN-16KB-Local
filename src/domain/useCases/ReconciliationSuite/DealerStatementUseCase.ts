import {
  IGetDealerStatementParams,
  IReconciliationSuiteRepository,
} from '../../repositories/IReconciliationSuiteRepository';

export class DealerStatementUseCase {
  private readonly repository: IReconciliationSuiteRepository;

  constructor(repository: IReconciliationSuiteRepository) {
    this.repository = repository;
  }

  async execute(params: IGetDealerStatementParams): Promise<any> {
    return this.repository.getDealerStatement(params);
  }
}
