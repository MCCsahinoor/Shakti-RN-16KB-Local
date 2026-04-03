
import { DashboardSalesTrxListTransaction } from "./DashboardSalesTrxListTransaction";
import { InvoivePagination } from "./InvoivePagination";

export interface IDashboardSalesTrxListResponse {
  transactions: DashboardSalesTrxListTransaction[];
  pagination: InvoivePagination[];
}

export class DashboardSalesTrxListResponse {
  private readonly transactions: DashboardSalesTrxListTransaction[];
  private readonly pagination: InvoivePagination[];

  constructor(data: any[]) {
    this.transactions =
      data
        .find(item => item.Key === 'Table0')
        ?.Value?.map((item: any) => new DashboardSalesTrxListTransaction(item)) || [];
    this.pagination =
      data
        .find(item => item.Key === 'Table1')
        ?.Value?.map((item: any) => new InvoivePagination(item)) || [];
  }

  public get Transactions(): DashboardSalesTrxListTransaction[] {
    return this.transactions;
  }

  public get Pagination(): InvoivePagination[] {
    return this.pagination;
  }

}
