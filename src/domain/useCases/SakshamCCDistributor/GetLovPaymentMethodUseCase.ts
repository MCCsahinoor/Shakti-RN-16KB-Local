import {ISakshamOrderApprovalRepository} from '../../repositories/ISakshamOrderApprovalRepository';
import {IGetLovPaymentMethodParams} from '../../repositories/ISakshamOrderApprovalRepository';

export class GetLovPaymentMethodUseCase {
  private readonly sakshamOrderApprovalRepository: ISakshamOrderApprovalRepository;

  constructor(sakshamOrderApprovalRepository: ISakshamOrderApprovalRepository) {
    this.sakshamOrderApprovalRepository = sakshamOrderApprovalRepository;
  }

  async execute(params: IGetLovPaymentMethodParams): Promise<any> {
    return this.sakshamOrderApprovalRepository.GetLovPaymentMethod(params);
  }
}
