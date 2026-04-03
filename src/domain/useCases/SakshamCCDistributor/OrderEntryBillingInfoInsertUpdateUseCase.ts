import {
  IBillingInfoRepository,
  IOrderEntryBillingInfoInsertUpdateParams,
} from '../../repositories/IBillingInfoRepository';

export class OrderEntryBillingInfoInsertUpdateUseCase {
  private readonly billingInfoRepository: IBillingInfoRepository;

  constructor(billingInfoRepository: IBillingInfoRepository) {
    this.billingInfoRepository = billingInfoRepository;
  }

  async execute(
    params: IOrderEntryBillingInfoInsertUpdateParams,
  ): Promise<any> {
    return this.billingInfoRepository.OrderEntryBillingInfoInsertUpdate(params);
  }
}
