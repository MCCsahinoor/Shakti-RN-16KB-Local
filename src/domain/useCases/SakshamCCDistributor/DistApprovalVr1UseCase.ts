import {ISakshamOrderApprovalRepository} from '../../repositories/ISakshamOrderApprovalRepository';
import {IDistApproval_Vr1Params} from '../../repositories/ISakshamOrderApprovalRepository';

export class DistApprovalVr1UseCase {
  private readonly sakshamOrderApprovalRepository: ISakshamOrderApprovalRepository;

  constructor(sakshamOrderApprovalRepository: ISakshamOrderApprovalRepository) {
    this.sakshamOrderApprovalRepository = sakshamOrderApprovalRepository;
  }

  async execute(params: IDistApproval_Vr1Params): Promise<any> {
    return this.sakshamOrderApprovalRepository.DistApproval_Vr1(params);
  }
}
