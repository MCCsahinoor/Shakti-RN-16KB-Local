import {
  IInfluencerSiteApprovalRepository,
  IApproveMaterialReqParams,
} from '../../repositories/IInfluencerSiteApprovalRepository';

export class ApproveMaterialReqUseCase {
  constructor(private readonly repository: IInfluencerSiteApprovalRepository) {
    this.repository = repository;
  }

  async execute(params: IApproveMaterialReqParams): Promise<any> {
    return this.repository.ApproveMaterialReq(params);
  }
}
