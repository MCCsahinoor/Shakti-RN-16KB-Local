import {
  IGetBillToAgainstParams,
  IReconciliationSuiteRepository,
} from '../../repositories/IReconciliationSuiteRepository';
import {BillToAgainstResponse} from '../../entities/ReconciliationSuite/BillToAgainstResponse.entities';

export class BillToAgainstUseCase {
  private readonly repository: IReconciliationSuiteRepository;

  constructor(repository: IReconciliationSuiteRepository) {
    this.repository = repository;
  }

  async execute(
    params: IGetBillToAgainstParams,
  ): Promise<BillToAgainstResponse> {
    return this.repository.getBillToAgainst(params);
  }
}
