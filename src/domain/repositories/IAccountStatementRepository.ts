export interface IAccountStatementRepository {
  getAccountTypeList(): Promise<any>;
  getRetailerList(params: IGetRetailerListParams): Promise<any>;
  getDashboardSOA(params: IGetDashboardSOAParams): Promise<any>;
}

export interface IGetRetailerListParams {
  dealerCode: string;
}

export interface IGetDashboardSOAParams {
  dealerCode: string;
  childCode: string;
  indicator: string;
  type: string;
  pgNo: string;
  fromDate: string;
  toDate: string;
}
