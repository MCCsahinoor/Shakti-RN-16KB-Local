import {
  RetailerStockDetailsItem,
  IRetailerStockDetailsItem,
} from './RetailerStockDetails.entities';
import {StockDetailsItem, IStockDetailsItem} from './StockDetails.entities';

export interface IRetailerStockDetailsResponse {
  retailerDetails: RetailerStockDetailsItem[];
  stockDetails: StockDetailsItem[];
}

export class RetailerStockDetailsResponse {
  private readonly retailerDetails: RetailerStockDetailsItem[];
  private readonly stockDetails: StockDetailsItem[];

  constructor(data: any[]) {
    // Extract Table0 data (retailer details)
    const table0Data =
      data
        .find(item => item.Key === 'Table0')
        ?.Value?.find((subItem: any) => subItem.Key === 'Table0')?.Value || [];

    this.retailerDetails = table0Data.map(
      (item: IRetailerStockDetailsItem) => new RetailerStockDetailsItem(item),
    );

    // Extract Table1 data (stock details)
    const table1Data =
      data
        .find(item => item.Key === 'Table0')
        ?.Value?.find((subItem: any) => subItem.Key === 'Table1')?.Value || [];

    this.stockDetails = table1Data.map(
      (item: IStockDetailsItem) => new StockDetailsItem(item),
    );
  }

  public get RetailerDetails(): RetailerStockDetailsItem[] {
    return this.retailerDetails;
  }

  public get StockDetails(): StockDetailsItem[] {
    return this.stockDetails;
  }
}
