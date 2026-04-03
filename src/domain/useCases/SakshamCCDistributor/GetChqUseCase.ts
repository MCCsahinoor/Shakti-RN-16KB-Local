import {ISakshamOrderApprovalRepository} from '../../repositories/ISakshamOrderApprovalRepository';
import {IGetChqParams} from '../../repositories/ISakshamOrderApprovalRepository';

export class GetChqUseCase {
  private readonly sakshamOrderApprovalRepository: ISakshamOrderApprovalRepository;

  constructor(sakshamOrderApprovalRepository: ISakshamOrderApprovalRepository) {
    this.sakshamOrderApprovalRepository = sakshamOrderApprovalRepository;
  }

  async execute(params: IGetChqParams): Promise<any> {
    return this.sakshamOrderApprovalRepository.GetChq(params);
  }
}
