import {ISakshamOrderApprovalRepository} from '../../repositories/ISakshamOrderApprovalRepository';
import {IDistPendingRtlrParams} from '../../repositories/ISakshamOrderApprovalRepository';
import {DistPendingRtlrResponse} from '../../entities/SakshamCCDistributor/DistPendingRtlrResponse.entities';

export class DistPendingRtlrUseCase {
  private readonly sakshamOrderApprovalRepository: ISakshamOrderApprovalRepository;

  constructor(sakshamOrderApprovalRepository: ISakshamOrderApprovalRepository) {
    this.sakshamOrderApprovalRepository = sakshamOrderApprovalRepository;
  }

  async execute(
    params: IDistPendingRtlrParams,
  ): Promise<DistPendingRtlrResponse> {
    return this.sakshamOrderApprovalRepository.DistPendingRtlr(params);
  }
}
