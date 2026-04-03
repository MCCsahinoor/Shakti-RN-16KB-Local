import {
  I_Get_Urban_Site_Approval_Dtls_Request,
  IMiscellaneousRepository,
} from '../../repositories/IMiscellaneousRepository';

export class UrbanSiteApprovalDtlsUseCase {
  constructor(
    private readonly miscellaneousRepository: IMiscellaneousRepository,
  ) {
    this.miscellaneousRepository = miscellaneousRepository;
  }

  async execute(params: I_Get_Urban_Site_Approval_Dtls_Request): Promise<any> {
    return await this.miscellaneousRepository.GetUrbanSiteApprovalDtls(params);
  }
}
