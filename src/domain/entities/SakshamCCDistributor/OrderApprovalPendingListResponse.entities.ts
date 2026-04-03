import {
  OrderApprovalPendingListEntity,
  IOrderApprovalPendingListEntity,
} from './OrderApprovalPendingListEntity.entities';
import {
  OrderApprovalPaymentTypeEntity,
  IOrderApprovalPaymentTypeEntity,
} from './OrderApprovalPaymentTypeEntity.entities';

export interface IOrderApprovalPendingListResponse {
  pendingList: OrderApprovalPendingListEntity[];
  paymentType: OrderApprovalPaymentTypeEntity[];
}

export class OrderApprovalPendingListResponse {
  private readonly pendingList: OrderApprovalPendingListEntity[];
  private readonly paymentType: OrderApprovalPaymentTypeEntity[];

  constructor(data: any[]) {
    this.pendingList =
      data
        .find(item => item.Key === 'Table0')
        ?.Value?.map(
          (item: IOrderApprovalPendingListEntity) =>
            new OrderApprovalPendingListEntity(item),
        ) || [];
    this.paymentType =
      data
        .find(item => item.Key === 'Table1')
        ?.Value?.map(
          (item: IOrderApprovalPaymentTypeEntity) =>
            new OrderApprovalPaymentTypeEntity(item),
        ) || [];
  }

  public get PendingList(): OrderApprovalPendingListEntity[] {
    return this.pendingList;
  }

  public get PaymentType(): OrderApprovalPaymentTypeEntity[] {
    return this.paymentType;
  }
}
