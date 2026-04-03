import {
  ICCDistOrderApprovalRepository,
  OrderApprovalGetPendingRetailerParams,
} from '../../repositories/ICCDistOrderApprovalRepository';
import {OrderApprovalPendingRetailerResponse} from '../../entities/SakshamCCDistributor/CCDistOrderApprovalPendingRetailerResponse.entities';

export class OrderApprovalPendingRetailerUseCase {
  private readonly orderApprovalRepository: ICCDistOrderApprovalRepository;

  constructor(orderApprovalRepository: ICCDistOrderApprovalRepository) {
    this.orderApprovalRepository = orderApprovalRepository;
  }

  async execute(
    params: OrderApprovalGetPendingRetailerParams,
  ): Promise<OrderApprovalPendingRetailerResponse> {
    return this.orderApprovalRepository.OrderApprovalGetPendingRetailer(params);
  }
}
