import {SakshamOrderApprovalRepository} from '../../../infrastructure/repositories/SakshamCCDistributor/SakshamOrderApprovalRepository';
import {GetSubDResponse} from '../../entities/SakshamCCDistributor/GetSubDResponse.entities';

export class GetSubDUseCase {
  constructor(
    private sakshamOrderApprovalRepository: SakshamOrderApprovalRepository,
  ) {
    this.sakshamOrderApprovalRepository = sakshamOrderApprovalRepository;
  }

  async execute(params: any): Promise<GetSubDResponse> {
    return this.sakshamOrderApprovalRepository.GetSubD(params);
  }
}
