import {
  I_Otp_Validation,
  ISubDealerKycRepository,
} from '../../repositories/ISubDealerKycRepository';

export class GetOtpValidateUseCase {
  constructor(private readonly OtpData: ISubDealerKycRepository) {}

  async execute(data: I_Otp_Validation): Promise<any> {
    return await this.OtpData.getOtpValidation(data);
  }
}
