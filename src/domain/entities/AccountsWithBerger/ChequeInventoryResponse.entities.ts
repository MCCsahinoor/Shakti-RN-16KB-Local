import {
  CommonPagination,
  ICommonPagination,
} from '../Common/CommonPagination.entities';

export interface IChequeInventoryDealer {
  dlr_code: string;
  dlr_name: string;
  chq_cnt: string;
}

export interface IChequeInventoryResponse {
  dealers: IChequeInventoryDealer[];
  pagination: ICommonPagination[];
}

export class ChequeInventoryResponse {
  private readonly dealers: IChequeInventoryDealer[];
  private readonly pagination: ICommonPagination[];

  constructor(data: any[]) {
    this.dealers =
      data
        .find(item => item.Key === 'Table0')
        ?.Value?.map((item: any) => ({
          dlr_code: item.dlr_code,
          dlr_name: item.dlr_name,
          chq_cnt: item.chq_cnt,
        })) || [];
    this.pagination =
      data
        .find(item => item.Key === 'Table1')
        ?.Value?.map((item: any) => new CommonPagination(item)) || [];
  }

  public get Dealers(): IChequeInventoryDealer[] {
    return this.dealers;
  }

  public get Pagination(): ICommonPagination[] {
    return this.pagination;
  }
}
