import {
  IInfluencerSiteApprovalRepository,
  IInfluencerSiteApprovalStatusUpdateParams,
} from '../../repositories/IInfluencerSiteApprovalRepository';

export class InfluencerSiteApprovalStatusUpdateUseCase {
  constructor(private readonly repository: IInfluencerSiteApprovalRepository) {
    this.repository = repository;
  }

  async execute(
    params: IInfluencerSiteApprovalStatusUpdateParams,
  ): Promise<any> {
    return await this.repository.InfluencerSiteApprovalStatusUpdate(params);
  }
}
