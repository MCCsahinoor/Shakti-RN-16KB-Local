import {
  IInfluencerSiteApprovalParams,
  IInfluencerSiteApprovalRepository,
} from '../../repositories/IInfluencerSiteApprovalRepository';
import {InfluencerSiteApprovalResponse} from '../../entities/InfluencerSiteApproval/InfluencerSiteApprovalResponse.entities';

export class GetInfluencerSiteApprovalListUseCase {
  constructor(private readonly repository: IInfluencerSiteApprovalRepository) {
    this.repository = repository;
  }

  async execute(params: IInfluencerSiteApprovalParams): Promise<InfluencerSiteApprovalResponse> {
    return await this.repository.GetInfluencerSiteApprovalList(params);
  }
}
