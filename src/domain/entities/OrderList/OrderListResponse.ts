import {CommonPagination} from '../Common/CommonPagination.entities';
import {OrderListDetails} from './OrderListDetails';

export interface IOrderListResponse {
  details: OrderListDetails[];
  pagination: CommonPagination[];
}

export class OrderListResponse {
  private readonly orderList: OrderListDetails[];
  private readonly pagination: CommonPagination[];

  constructor(data: any[]) {
    this.orderList =
      data
        .find(item => item.Key === 'Table0')
        ?.Value?.map((item: any) => new OrderListDetails(item)) || [];
    this.pagination =
      data
        .find(item => item.Key === 'Table1')
        ?.Value?.map((item: any) => new CommonPagination(item)) || [];
  }

  public get OrderList(): OrderListDetails[] {
    return this.orderList;
  }

  public get Pagination(): CommonPagination[] {
    return this.pagination;
  }
}
