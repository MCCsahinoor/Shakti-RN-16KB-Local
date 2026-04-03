import {
  IInfluencerSiteApprovalRepository,
  ISiteMaterialReqApprovalParams,
} from '../../repositories/IInfluencerSiteApprovalRepository';
import {SiteMaterialReqApprovalGetListResponse} from '../../entities/InfluencerSiteApproval/SiteMaterialReqApprovalGetListResponse.entities';

export class SiteMaterialReqApprovalGetListUseCase {
  constructor(private readonly repository: IInfluencerSiteApprovalRepository) {
    this.repository = repository;
  }

  async execute(
    params: ISiteMaterialReqApprovalParams,
  ): Promise<SiteMaterialReqApprovalGetListResponse> {
    return this.repository.SiteMaterialReqApprovalGetList(params);
  }
}
