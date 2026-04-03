import {ISakshamOrderApprovalRepository} from '../../repositories/ISakshamOrderApprovalRepository';
import {LovOrderTypeResponse} from '../../entities/SakshamCCDistributor/LovOrderTypeResponse.entities';

export class GetLovOrderTypeUseCase {
  private readonly sakshamOrderApprovalRepository: ISakshamOrderApprovalRepository;

  constructor(sakshamOrderApprovalRepository: ISakshamOrderApprovalRepository) {
    this.sakshamOrderApprovalRepository = sakshamOrderApprovalRepository;
  }

  async execute(): Promise<LovOrderTypeResponse> {
    return this.sakshamOrderApprovalRepository.GetLovOrderType();
  }
}
