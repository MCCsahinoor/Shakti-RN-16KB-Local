import {
  IGetDistributorApplicableDealerListVr1Params,
  ISchemeReconcilationRepository,
} from '../../repositories/ISchemeReconcilationRepository';
import {DistributorApplicableDealerListResult} from '../../entities/AccountsWithBerger/DistributorApplicableDealerList';

export class DistributorApplicableDealerListUseCase {
  private readonly schemeReconcilationRepository: ISchemeReconcilationRepository;

  constructor(schemeReconcilationRepository: ISchemeReconcilationRepository) {
    this.schemeReconcilationRepository = schemeReconcilationRepository;
  }

  async execute(
    params: IGetDistributorApplicableDealerListVr1Params,
  ): Promise<DistributorApplicableDealerListResult> {
    return this.schemeReconcilationRepository.GetDistributorApplicableDealerListVr1(
      params,
    );
  }
}
