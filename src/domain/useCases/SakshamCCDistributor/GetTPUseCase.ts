import {ISakshamOrderApprovalRepository} from '../../repositories/ISakshamOrderApprovalRepository';
import {IGetTPParams} from '../../repositories/ISakshamOrderApprovalRepository';
import {GetTPResponse} from '../../entities/SakshamCCDistributor/GetTPResponse.entities';

export class GetTPUseCase {
  private readonly sakshamOrderApprovalRepository: ISakshamOrderApprovalRepository;

  constructor(sakshamOrderApprovalRepository: ISakshamOrderApprovalRepository) {
    this.sakshamOrderApprovalRepository = sakshamOrderApprovalRepository;
  }

  async execute(params: IGetTPParams): Promise<GetTPResponse> {
    return this.sakshamOrderApprovalRepository.GetTP(params);
  }
}
