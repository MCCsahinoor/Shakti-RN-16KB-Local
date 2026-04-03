import {
  IInfluencerSiteApprovalRepository,
  IGetMaterialReqDtlsParams,
} from '../../repositories/IInfluencerSiteApprovalRepository';

export class GetMaterialReqDtlsUseCase {
  constructor(private readonly repository: IInfluencerSiteApprovalRepository) {
    this.repository = repository;
  }

  async execute(params: IGetMaterialReqDtlsParams): Promise<any> {
    return this.repository.GetMaterialReqDtls(params);
  }
}
