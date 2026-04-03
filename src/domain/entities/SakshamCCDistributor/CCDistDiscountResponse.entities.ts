import {CCDistDiscountDetailItem} from './CCDistDiscountList.entities';
import {CCDistDiscountDetailRetailerItem} from './CCDistDiscountRetailerList.entities';

export interface ICCDistDiscountResponse {
  discountList: CCDistDiscountDetailItem[];
  retailerList: CCDistDiscountDetailRetailerItem[];
}

export class CCDistDiscountResponse {
  private readonly discountList: CCDistDiscountDetailItem[];
  private readonly retailerList: CCDistDiscountDetailRetailerItem[];

  constructor(data: any[]) {
    this.discountList =
      data
        .find(item => item.Key === 'Table0')
        ?.Value?.map((item: any) => new CCDistDiscountDetailItem(item)) || [];
    this.retailerList =
      data
        .find(item => item.Key === 'Table1')
        ?.Value?.map(
          (item: any) => new CCDistDiscountDetailRetailerItem(item),
        ) || [];
  }

  public get DiscountList(): CCDistDiscountDetailItem[] {
    return this.discountList;
  }
  public get RetailerList(): CCDistDiscountDetailRetailerItem[] {
    return this.retailerList;
  }
}
