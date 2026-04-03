import {
  I_CashWs_FormDataItem,
  //   I_CashWsKyc_Submit_Request,
  //   I_CashWs_FormDataItem,
  ICashWsSubDealerKycRepository,
} from '../../repositories/ICashWsSubDealerRepository';

export class CashWsSubDealerKycSubmitUseCase {
  constructor(
    private readonly CashWsSubDealerKycRepository: ICashWsSubDealerKycRepository,
  ) {
    this.CashWsSubDealerKycRepository = CashWsSubDealerKycRepository;
  }
  async execute(Kycdata: I_CashWs_FormDataItem[]): Promise<any> {
    return await this.CashWsSubDealerKycRepository.CashWsSubDealerKycSubmit(
      Kycdata,
    );
  }
}
