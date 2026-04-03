import {OrderHeader, IOrderHeader} from './OrderHeader.entities';
import {OrderDetails, IOrderDetails} from './OrderDetails.entities';

export interface IInvoiceDetailsResponse {
  orderHeader: OrderHeader[];
  orderDetails: OrderDetails[];
}

export class InvoiceDetailsResponse {
  private readonly orderHeader: OrderHeader[];
  private readonly orderDetails: OrderDetails[];

  constructor(data: any[]) {
    this.orderHeader =
      data
        .find(item => item.Key === 'Table0')
        ?.Value?.map((item: IOrderHeader) => new OrderHeader(item)) || [];
    this.orderDetails =
      data
        .find(item => item.Key === 'Table1')
        ?.Value?.map((item: IOrderDetails) => new OrderDetails(item)) || [];
  }

  public get OrderHeader(): OrderHeader[] {
    return this.orderHeader;
  }

  public get OrderDetails(): OrderDetails[] {
    return this.orderDetails;
  }
}
