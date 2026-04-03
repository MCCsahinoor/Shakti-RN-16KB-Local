import {
  I_CashWs_AadharValidate_Request,
  ICashWsSubDealerKycRepository,
} from '../../repositories/ICashWsSubDealerRepository';

export class GetCashWsAadharCardValidateUseCase {
  constructor(private readonly KycData: ICashWsSubDealerKycRepository) {}

  async execute(data: I_CashWs_AadharValidate_Request): Promise<any> {
    return await this.KycData.getCashWsAadharRequest(data);
  }
}
