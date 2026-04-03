import {
  I_CashWs_KycForm_Reject,
  ICashWsSubDealerKycRepository,
} from '../../repositories/ICashWsSubDealerRepository';

export class GetCashWsKycFormRejectUseCase {
  constructor(private readonly KycData: ICashWsSubDealerKycRepository) {}

  async execute(data: I_CashWs_KycForm_Reject): Promise<any> {
    return await this.KycData.getKycFormReject(data);
  }
}
