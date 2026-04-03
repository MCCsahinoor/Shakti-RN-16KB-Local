export interface ISakshamOrderDashboardRepository {
  DashboardDistInvlvl1(params: IDashboardDistInvlvl1Params): Promise<any>;
  DashboardDistInvlvl2(params: IDashboardDistInvlvl2Params): Promise<any>;
  DashboardDistInvlvl3(params: IDashboardDistInvlvl3Params): Promise<any>;
}

export interface IDashboardDistInvlvl1Params {
  dist_code: string;
  fdate: string;
  tdate: string;
}

export interface IDashboardDistInvlvl2Params {
  dist_code: string;
  fdate: string;
  tdate: string;
}

export interface IDashboardDistInvlvl3Params {
  dist_code: string;
  rtlr_code: string;
  fdate: string;
  tdate: string;
}
