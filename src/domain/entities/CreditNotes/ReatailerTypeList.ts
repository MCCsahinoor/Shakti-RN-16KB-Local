export interface IRetailerTypeItem {
    RTLR_CODE: string;
    RTLR_NAME: string;
    SEQ: number;
    DEPOT_CODE: string;
    listDashboardRetailerModel: any | null;
}

export interface RetailerTypeListResponse {
    UserValid: { ValidUserYN: string };
    NoOfRecord: number;
    Ds: Array<{ Value: Array<IRetailerTypeItem> }>;
}

export interface RetailerTypeListResult {
    result: RetailerList[];
    isValid: boolean;
}
export interface IRetailerTypeItem {
  RTLR_CODE: string;
  RTLR_NAME: string;
  SEQ: number;
  DEPOT_CODE: string;
  listDashboardRetailerModel: any ;
}

export class RetailerList {
  private readonly rtlrCode: string;
  private readonly rtlrName: string;
  private readonly seq: number;
  private readonly depotCode: string;
  private readonly dashboardRetailerModel: any | null;

  constructor(data: IRetailerTypeItem) {
    this.rtlrCode = data.RTLR_CODE ?? '';
    this.rtlrName = data.RTLR_NAME ?? '';
    this.seq = data.SEQ ?? 0;
    this.depotCode = data.DEPOT_CODE ?? '';
    this.dashboardRetailerModel = data.listDashboardRetailerModel ?? null;
  }

  public get RetailerCode(): string {
    return this.rtlrCode;
  }

  public get RetailerName(): string {
    return this.rtlrName;
  }

  public get Sequence(): number {
    return this.seq;
  }

  public get DepotCode(): string {
    return this.depotCode;
  }

  public get DashboardRetailerModel(): any | null {
    return this.dashboardRetailerModel;
  }
}

