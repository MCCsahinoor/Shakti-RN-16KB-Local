import {ISakshamOrderApprovalRepository} from '../../repositories/ISakshamOrderApprovalRepository';
import {IValidateAndInsertOrderParams} from '../../repositories/ISakshamOrderApprovalRepository';

export class ValidateAndInsertOrderUseCase {
  private readonly sakshamOrderApprovalRepository: ISakshamOrderApprovalRepository;

  constructor(sakshamOrderApprovalRepository: ISakshamOrderApprovalRepository) {
    this.sakshamOrderApprovalRepository = sakshamOrderApprovalRepository;
  }

  async execute(params: IValidateAndInsertOrderParams): Promise<any> {
    return this.sakshamOrderApprovalRepository.ValidateAndInsertOrder(params);
  }
}
