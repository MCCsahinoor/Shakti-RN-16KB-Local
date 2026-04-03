import {IBillingInfoRepository} from '../../repositories/IBillingInfoRepository';
import {StateResponse} from '../../entities/SakshamCCDistributor/StateResponse.entities';

export class GetStateUseCase {
  private readonly billingInfoRepository: IBillingInfoRepository;

  constructor(billingInfoRepository: IBillingInfoRepository) {
    this.billingInfoRepository = billingInfoRepository;
  }

  async execute(): Promise<StateResponse> {
    return this.billingInfoRepository.GetState();
  }
}
