import {CNDNTransaction} from './CNDNTransaction.entities';
import {CommonPagination} from '../Common/CommonPagination.entities';
import {CNDNDealerInfo} from './CNDNDealerInfo.entities';

export interface ICNDNResponse {
  transactions: CNDNTransaction[];
  pagination: CommonPagination[];
  dealerInfo: CNDNDealerInfo[];
}

export class CNDNResponse {
  private readonly transactions: CNDNTransaction[];
  private readonly pagination: CommonPagination[];
  private readonly dealerInfo: CNDNDealerInfo[];

  constructor(data: any[]) {
    this.transactions =
      data
        .find(item => item.Key === 'Table0')
        ?.Value?.map((item: any) => new CNDNTransaction(item)) || [];
    this.pagination =
      data
        .find(item => item.Key === 'Table1')
        ?.Value?.map((item: any) => new CommonPagination(item)) || [];
    this.dealerInfo =
      data
        .find(item => item.Key === 'Table2')
        ?.Value?.map((item: any) => new CNDNDealerInfo(item)) || [];
  }

  public get Transactions(): CNDNTransaction[] {
    return this.transactions;
  }

  public get Pagination(): CommonPagination[] {
    return this.pagination;
  }

  public get DealerInfo(): CNDNDealerInfo[] {
    return this.dealerInfo;
  }
}
