import {CartListItem, ICartListItem} from './CartList.entities';
import {
  RetailerDetailsItem,
  IRetailerDetailsItem,
} from './RetailerDetails.entities';

export interface IInvoiceGetDetailResponse {
  cartList: CartListItem[];
  retailerDetails: RetailerDetailsItem[];
}

export class InvoiceGetDetailResponse {
  private readonly cartList: CartListItem[];
  private readonly retailerDetails: RetailerDetailsItem[];

  constructor(data: any[]) {
    this.cartList =
      data
        .find(item => item.Key === 'Table0')
        ?.Value?.map((item: ICartListItem) => new CartListItem(item)) || [];
    this.retailerDetails =
      data
        .find(item => item.Key === 'Table1')
        ?.Value?.map(
          (item: IRetailerDetailsItem) => new RetailerDetailsItem(item),
        ) || [];
  }

  public get CartList(): CartListItem[] {
    return this.cartList;
  }

  public get RetailerDetails(): RetailerDetailsItem[] {
    return this.retailerDetails;
  }
}
