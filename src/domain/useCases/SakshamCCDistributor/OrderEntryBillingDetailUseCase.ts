import {
  IBillingInfoRepository,
  IGetOrderEntryBillingInfoDetailParams,
} from '../../repositories/IBillingInfoRepository';
import {BillingInfoDetailResponse} from '../../entities/SakshamCCDistributor/BillingInfoDetailResponse.entities';

export class OrderEntryBillingDetailUseCase {
  private readonly billingInfoRepository: IBillingInfoRepository;

  constructor(billingInfoRepository: IBillingInfoRepository) {
    this.billingInfoRepository = billingInfoRepository;
  }

  async execute(
    params: IGetOrderEntryBillingInfoDetailParams,
  ): Promise<BillingInfoDetailResponse> {
    return this.billingInfoRepository.GetOrderEntryBillingInfoDetail(params);
  }
}
