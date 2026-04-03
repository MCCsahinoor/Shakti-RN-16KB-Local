import {
  I_Get_Idea_Approval_Dtls_Request,
  IMiscellaneousRepository,
} from '../../repositories/IMiscellaneousRepository';

export class IdeaApprovalDtlsUseCase {
  constructor(
    private readonly miscellaneousRepository: IMiscellaneousRepository,
  ) {
    this.miscellaneousRepository = miscellaneousRepository;
  }

  async execute(params: I_Get_Idea_Approval_Dtls_Request): Promise<any> {
    return await this.miscellaneousRepository.GetIdeaApprovalDtls(params);
  }
}