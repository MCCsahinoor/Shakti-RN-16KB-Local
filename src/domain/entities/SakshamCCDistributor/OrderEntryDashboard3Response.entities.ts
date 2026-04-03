import {OrderEntryDashboard3RetailerList} from './OrderEntryDashboard3RetailerList.entities';
import {OrderEntryDashboard3SKUList} from './OrderEntryDashboard3SKUList.entities';

export class DashboardDistInvlvl3Response {
  private readonly retailerList: OrderEntryDashboard3RetailerList[];
  private readonly skuList: OrderEntryDashboard3SKUList[];

  constructor(data: any[]) {
    this.retailerList =
      data
        .find(item => item.Key === 'Table0')
        ?.Value?.map(
          (item: any) => new OrderEntryDashboard3RetailerList(item),
        ) || [];

    this.skuList =
      data
        .find(item => item.Key === 'Table1')
        ?.Value?.map((item: any) => new OrderEntryDashboard3SKUList(item)) ||
      [];
  }

  public get RetailerList(): OrderEntryDashboard3RetailerList[] {
    return this.retailerList;
  }

  public get SkuList(): OrderEntryDashboard3SKUList[] {
    return this.skuList;
  }
}
