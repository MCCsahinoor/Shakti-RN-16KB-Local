import {ISakshamOrderApprovalRepository} from '../../repositories/ISakshamOrderApprovalRepository';
import {IGetBilltoParams} from '../../repositories/ISakshamOrderApprovalRepository';
import {GetBilltoResponse} from '../../entities/SakshamCCDistributor/GetBilltoResponse.entities';

export class GetBilltoUseCase {
  private readonly sakshamOrderApprovalRepository: ISakshamOrderApprovalRepository;

  constructor(sakshamOrderApprovalRepository: ISakshamOrderApprovalRepository) {
    this.sakshamOrderApprovalRepository = sakshamOrderApprovalRepository;
  }

  async execute(params: IGetBilltoParams): Promise<GetBilltoResponse> {
    return this.sakshamOrderApprovalRepository.GetBillto(params);
  }
}
