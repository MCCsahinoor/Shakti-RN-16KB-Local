import {
  I_Contractor_Approval_Request,
  I_Contractor_Submit_Request,
  IContratorApprovalRepository,
} from '../../repositories/IContractorApprovalRepository';

export class GetContrctorSubmitUseCase {
  constructor(private readonly Data: IContratorApprovalRepository) {}
  async execute(data: I_Contractor_Submit_Request): Promise<any> {
    return await this.Data.getContractorSubmit(data);
  }
}
