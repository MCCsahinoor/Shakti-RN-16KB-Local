import {
  I_InsertUpdateUrbanSiteApprovReject_Request,
  IMiscellaneousRepository,
} from '../../repositories/IMiscellaneousRepository';

export class UrbanSiteApproveRejectUseCase {
  constructor(
    private readonly miscellaneousRepository: IMiscellaneousRepository,
  ) {
    this.miscellaneousRepository = miscellaneousRepository;
  }
  async execute(
    UrbanSiteApproveRejectData: I_InsertUpdateUrbanSiteApprovReject_Request,
  ): Promise<any> {
    return await this.miscellaneousRepository.InsertUpdateUrbanSiteApprovReject(
      UrbanSiteApproveRejectData,
    );
  }
}
