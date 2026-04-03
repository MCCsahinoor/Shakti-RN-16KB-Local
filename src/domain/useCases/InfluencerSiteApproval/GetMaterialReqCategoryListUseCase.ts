import {IInfluencerSiteApprovalRepository} from '../../repositories/IInfluencerSiteApprovalRepository';

export class GetMaterialReqCategoryListUseCase {
  constructor(private readonly repository: IInfluencerSiteApprovalRepository) {
    this.repository = repository;
  }

  async execute(): Promise<any> {
    return this.repository.GetMaterialReqCategoryList();
  }
}
