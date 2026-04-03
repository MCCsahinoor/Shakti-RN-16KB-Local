import {
  RetailerStockItem,
  IRetailerStockItem,
} from './RetailerStockItem.entities';

export interface IRetailerStockListResponse {
  retailerList: RetailerStockItem[];
}

export class RetailerStockListResponse {
  private readonly retailerList: RetailerStockItem[];

  constructor(data: any[]) {
    this.retailerList =
      data
        .find(item => item.Key === 'Table0')
        ?.Value?.map((item: any) => new RetailerStockItem(item)) || [];
  }

  public get RetailerList(): RetailerStockItem[] {
    return this.retailerList;
  }
}
