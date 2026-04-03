import {DistributorApplicableDealerListResponse} from '../../entities/SakshamCCDistributor/DistributorApplicableDealerListResponse.entities';
import {
  GetDistributorApplicableDealerListParams,
  ISakshamOrderHistoryRepository,
} from '../../repositories/ISakshamOrderHistoryRepository';

export class DistributorApplicableDealerListUseCase {
  private readonly sakshamOrderHistoryRepository: ISakshamOrderHistoryRepository;

  constructor(sakshamOrderHistoryRepository: ISakshamOrderHistoryRepository) {
    this.sakshamOrderHistoryRepository = sakshamOrderHistoryRepository;
  }

  async execute(
    params: GetDistributorApplicableDealerListParams,
  ): Promise<DistributorApplicableDealerListResponse> {
    return this.sakshamOrderHistoryRepository.GetDistributorApplicableDealerList(
      params,
    );
  }
}
