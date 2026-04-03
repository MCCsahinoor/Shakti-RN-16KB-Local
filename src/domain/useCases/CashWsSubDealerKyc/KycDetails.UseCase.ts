import {
  I_Cash_Ws_KycForm_Request,
  ICashWsSubDealerKycRepository,
} from '../../repositories/ICashWsSubDealerRepository';

export class GetCashWsKycFormUseCase {
  constructor(private readonly KycData: ICashWsSubDealerKycRepository) {}

  async execute(data: I_Cash_Ws_KycForm_Request): Promise<any> {
    return await this.KycData.getCashWsKycForm(data);
  }
}
