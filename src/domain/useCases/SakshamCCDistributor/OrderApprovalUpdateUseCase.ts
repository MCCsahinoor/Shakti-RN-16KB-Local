import {
  ICCDistOrderApprovalRepository,
  OrderApprovalUpdateParams,
} from '../../repositories/ICCDistOrderApprovalRepository';

export class OrderApprovalUpdateUseCase {
  private readonly orderApprovalRepository: ICCDistOrderApprovalRepository;

  constructor(orderApprovalRepository: ICCDistOrderApprovalRepository) {
    this.orderApprovalRepository = orderApprovalRepository;
  }

  async execute(params: OrderApprovalUpdateParams): Promise<any> {
    return this.orderApprovalRepository.OrderApprovalUpdate(params);
  }
}
