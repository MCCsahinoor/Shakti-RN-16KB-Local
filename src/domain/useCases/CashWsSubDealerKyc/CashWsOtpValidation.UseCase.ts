import {
  I_CashWs_Otp_Validation,
  ICashWsSubDealerKycRepository,
} from '../../repositories/ICashWsSubDealerRepository';

export class GetCashWsOtpValidateUseCase {
  constructor(private readonly OtpData: ICashWsSubDealerKycRepository) {}

  async execute(data: I_CashWs_Otp_Validation): Promise<any> {
    return await this.OtpData.getCashWsOtpValidation(data);
  }
}
