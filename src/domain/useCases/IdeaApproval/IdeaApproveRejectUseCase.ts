import {
  I_InsertUpdateIdeaApprovReject_Request,
  IMiscellaneousRepository,
} from '../../repositories/IMiscellaneousRepository';

export class IdeaApproveRejectUseCase {
  constructor(
    private readonly miscellaneousRepository: IMiscellaneousRepository,
  ) {
    this.miscellaneousRepository = miscellaneousRepository;
  }
  async execute(
    IdeaApproveRejectData: I_InsertUpdateIdeaApprovReject_Request,
  ): Promise<any> {
    return await this.miscellaneousRepository.InsertUpdateIdeaApprovReject(
      IdeaApproveRejectData,
    );
  }
}