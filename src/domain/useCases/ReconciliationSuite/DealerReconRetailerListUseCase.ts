import {IReconciliationSuiteRepository} from '../../repositories/IReconciliationSuiteRepository';

export class DealerReconRetailerListUseCase {
  private readonly repository: IReconciliationSuiteRepository;

  constructor(repository: IReconciliationSuiteRepository) {
    this.repository = repository;
  }

  async execute(): Promise<any> {
    return this.repository.getDealerReconRetailerList();
  }
}
