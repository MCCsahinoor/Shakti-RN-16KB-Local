import {DistGetListResponse} from '../../entities/SakshamCCDistributor/DistGetListResponse.entities';
import {
  DistGetListParams,
  ISakshamOrderHistoryRepository,
} from '../../repositories/ISakshamOrderHistoryRepository';

export class DistGetListUseCase {
  private readonly sakshamOrderHistoryRepository: ISakshamOrderHistoryRepository;

  constructor(sakshamOrderHistoryRepository: ISakshamOrderHistoryRepository) {
    this.sakshamOrderHistoryRepository = sakshamOrderHistoryRepository;
  }

  async execute(params: DistGetListParams): Promise<DistGetListResponse> {
    return this.sakshamOrderHistoryRepository.DistGetList(params);
  }
}
