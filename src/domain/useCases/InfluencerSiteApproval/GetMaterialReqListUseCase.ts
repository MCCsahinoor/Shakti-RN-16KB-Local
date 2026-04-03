import {MaterialReqListResponse} from '../../entities/InfluencerSiteApproval/MaterialReqListResponse.entities';
import {
  IInfluencerSiteApprovalRepository,
  IGetMaterialReqListParams,
} from '../../repositories/IInfluencerSiteApprovalRepository';

export class GetMaterialReqListUseCase {
  constructor(private readonly repository: IInfluencerSiteApprovalRepository) {
    this.repository = repository;
  }

  async execute(
    params: IGetMaterialReqListParams,
  ): Promise<MaterialReqListResponse> {
    return this.repository.GetMaterialReqList(params);
  }
}
