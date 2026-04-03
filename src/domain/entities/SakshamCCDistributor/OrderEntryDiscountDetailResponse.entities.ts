import {OrderEntryDiscountDetailItem} from './OrderEntryDiscountList.entities';
import {OrderEntryDiscountDetailRetailerItem} from './OrderEntryDiscountRetailerList.entities';

export interface IOrderEntryDiscountDetailResponse {
  discountList: OrderEntryDiscountDetailItem[];
  retailerList: OrderEntryDiscountDetailRetailerItem[];
}

export class OrderEntryDiscountDetailResponse {
  private readonly discountList: OrderEntryDiscountDetailItem[];
  private readonly retailerList: OrderEntryDiscountDetailRetailerItem[];

  constructor(data: any[]) {
    this.discountList =
      data
        .find(item => item.Key === 'Table0')
        ?.Value?.map((item: any) => new OrderEntryDiscountDetailItem(item)) ||
      [];
    this.retailerList =
      data
        .find(item => item.Key === 'Table1')
        ?.Value?.map(
          (item: any) => new OrderEntryDiscountDetailRetailerItem(item),
        ) || [];
  }

  public get DiscountList(): OrderEntryDiscountDetailItem[] {
    return this.discountList;
  }
  public get RetailerList(): OrderEntryDiscountDetailRetailerItem[] {
    return this.retailerList;
  }
}
