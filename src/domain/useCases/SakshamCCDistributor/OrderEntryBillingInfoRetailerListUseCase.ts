import {IBillingInfoRepository} from '../../repositories/IBillingInfoRepository';
import {IGetOrderEntryBillingInfoRetailerListParams} from '../../repositories/IBillingInfoRepository';
import {BillingInfoRetailerListResponse} from '../../entities/SakshamCCDistributor/BillingInfoRetailerListResponse.entities';

export class OrderEntryBillingInfoRetailerListUseCase {
  constructor(private readonly billingInfoRepository: IBillingInfoRepository) {
    this.billingInfoRepository = billingInfoRepository;
  }

  async execute(
    params: IGetOrderEntryBillingInfoRetailerListParams,
  ): Promise<BillingInfoRetailerListResponse> {
    return this.billingInfoRepository.GetOrderEntryBillingInfoRetailerList(
      params,
    );
  }
}
