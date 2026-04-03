import {CCDistDespatchCartListItem} from './CCDistDespatchCartList.entities';
import {CCDistDespatchRetailerDetailsItem} from './CCDistDespatchRetailerDetails.entities';

export interface ICCDistDespatchDetailResponse {
  cartList: CCDistDespatchCartListItem[];
  retailerDetails: CCDistDespatchRetailerDetailsItem[];
}

export class CCDistDespatchDetailResponse
  implements ICCDistDespatchDetailResponse
{
  public readonly cartList: CCDistDespatchCartListItem[];
  public readonly retailerDetails: CCDistDespatchRetailerDetailsItem[];

  constructor(data: any[]) {
    this.cartList =
      data
        ?.find((item: any) => item.Key === 'Table1')
        ?.Value?.map((item: any) => new CCDistDespatchCartListItem(item)) || [];
    this.retailerDetails =
      data
        ?.find((item: any) => item.Key === 'Table0')
        ?.Value?.map(
          (item: any) => new CCDistDespatchRetailerDetailsItem(item),
        ) || [];
  }

  public get CartList(): CCDistDespatchCartListItem[] {
    return this.cartList;
  }

  public get RetailerDetails(): CCDistDespatchRetailerDetailsItem[] {
    return this.retailerDetails;
  }
}
