import {
  I_KycForm_Request,
  ISubDealerKycRepository,
} from '../../repositories/ISubDealerKycRepository';

export class GetKycFormUseCase {
  constructor(private readonly KycData: ISubDealerKycRepository) {}

  async execute(data: I_KycForm_Request): Promise<any> {
    return await this.KycData.getKycForm(data);
  }
}
