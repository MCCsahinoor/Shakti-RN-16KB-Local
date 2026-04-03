import {
  DistPendingRtlrOrderDetails,
  IDistPendingRtlrOrderDetails,
} from './DistPendingRtlrOrderDetails.entities';
import {
  PaymentTypeDetails,
  IPaymentTypeDetails,
} from './PaymentTypeDetails.entities';

export class DistPendingRtlrOrderResponse {
  private readonly pendingOrders: DistPendingRtlrOrderDetails[];
  private readonly paymentTypes: PaymentTypeDetails[];

  constructor(data: any[]) {
    this.pendingOrders =
      data
        .find(item => item.Key === 'Table0')
        ?.Value?.map(
          (item: IDistPendingRtlrOrderDetails) =>
            new DistPendingRtlrOrderDetails(item),
        ) || [];

    this.paymentTypes =
      data
        .find(item => item.Key === 'Table1')
        ?.Value?.map(
          (item: IPaymentTypeDetails) => new PaymentTypeDetails(item),
        ) || [];
  }

  public get PendingOrders(): DistPendingRtlrOrderDetails[] {
    return this.pendingOrders;
  }

  public get PaymentTypes(): PaymentTypeDetails[] {
    return this.paymentTypes;
  }
}
