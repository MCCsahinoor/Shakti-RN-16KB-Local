import {
  IOrderEntryValidateParams,
  ISakshamOrderApprovalRepository,
} from '../../repositories/ISakshamOrderApprovalRepository';
import {OrderEntryValidateResponse} from '../../entities/SakshamCCDistributor/OrderEntryValidateResponse.entities';

export class OrderEntryValidateUseCase {
  private readonly sakshamOrderApprovalRepository: ISakshamOrderApprovalRepository;

  constructor(sakshamOrderApprovalRepository: ISakshamOrderApprovalRepository) {
    this.sakshamOrderApprovalRepository = sakshamOrderApprovalRepository;
  }

  async execute(
    params: IOrderEntryValidateParams,
  ): Promise<OrderEntryValidateResponse> {
    return this.sakshamOrderApprovalRepository.OrderEntryValidate(params);
  }
}
