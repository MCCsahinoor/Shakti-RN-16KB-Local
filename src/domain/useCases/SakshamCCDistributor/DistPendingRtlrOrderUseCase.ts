import {ISakshamOrderApprovalRepository} from '../../repositories/ISakshamOrderApprovalRepository';
import {IDistPendingRtlrOrderParams} from '../../repositories/ISakshamOrderApprovalRepository';
import {DistPendingRtlrOrderResponse} from '../../entities/SakshamCCDistributor/DistPendingRtlrOrderResponse.entities';

export class DistPendingRtlrOrderUseCase {
  private readonly sakshamOrderApprovalRepository: ISakshamOrderApprovalRepository;

  constructor(sakshamOrderApprovalRepository: ISakshamOrderApprovalRepository) {
    this.sakshamOrderApprovalRepository = sakshamOrderApprovalRepository;
  }

  async execute(
    params: IDistPendingRtlrOrderParams,
  ): Promise<DistPendingRtlrOrderResponse> {
    return this.sakshamOrderApprovalRepository.DistPendingRtlrOrder(params);
  }
}
