import {IBillingInfoRepository} from '../../repositories/IBillingInfoRepository';
import {IOrderEntryBillingInfoValidateParams} from '../../repositories/IBillingInfoRepository';
import {BillingInfoValidateResponse} from '../../entities/SakshamCCDistributor/BillingInfoValidateResponse.entities';

export class OrderEntryBillingInfoValidateUseCase {
  constructor(private readonly billingInfoRepository: IBillingInfoRepository) {
    this.billingInfoRepository = billingInfoRepository;
  }

  async execute(
    params: IOrderEntryBillingInfoValidateParams,
  ): Promise<BillingInfoValidateResponse> {
    return this.billingInfoRepository.OrderEntryBillingInfoValidate(params);
  }
}
