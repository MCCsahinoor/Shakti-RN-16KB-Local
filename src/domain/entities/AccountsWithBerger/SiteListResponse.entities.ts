import {
  CommonPagination,
  ICommonPagination,
} from '../Common/CommonPagination.entities';

export interface ISiteListItem {
  dlr_name: string;
  chq_cnt: string;
  dlr_bill_to: string;
}

export interface ISiteListResponse {
  sites: ISiteListItem[];
  pagination: ICommonPagination[];
}

export class SiteListResponse {
  private readonly sites: ISiteListItem[];
  private readonly pagination: ICommonPagination[];

  constructor(data: any[]) {
    this.sites =
      data
        .find(item => item.Key === 'Table0')
        ?.Value?.map((item: any) => ({
          dlr_name: item.dlr_name,
          dlr_bill_to: item.dlr_bill_to,
          chq_cnt: item.chq_cnt,
        })) || [];
    this.pagination =
      data
        .find(item => item.Key === 'Table1')
        ?.Value?.map((item: any) => new CommonPagination(item)) || [];
  }

  public get Sites(): ISiteListItem[] {
    return this.sites;
  }

  public get Pagination(): ICommonPagination[] {
    return this.pagination;
  }
}
