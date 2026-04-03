import {
  I_AadharValidate_Request,
  ISubDealerKycRepository,
} from '../../repositories/ISubDealerKycRepository';

export class GetAadharCardValidateUseCase {
  constructor(private readonly KycData: ISubDealerKycRepository) {}

  async execute(data: I_AadharValidate_Request): Promise<any> {
    return await this.KycData.getAadharRequest(data);
  }
}
