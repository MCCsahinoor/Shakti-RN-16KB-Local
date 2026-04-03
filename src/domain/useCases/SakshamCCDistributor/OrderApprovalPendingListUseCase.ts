import {
  ICCDistOrderApprovalRepository,
  OrderApprovalGetPendingListParams,
} from '../../repositories/ICCDistOrderApprovalRepository';

export class OrderApprovalPendingListUseCase {
  private readonly orderApprovalRepository: ICCDistOrderApprovalRepository;

  constructor(orderApprovalRepository: ICCDistOrderApprovalRepository) {
    this.orderApprovalRepository = orderApprovalRepository;
  }

  async execute(params: OrderApprovalGetPendingListParams): Promise<any> {
    return this.orderApprovalRepository.OrderApprovalGetPendingList(params);
  }
}
