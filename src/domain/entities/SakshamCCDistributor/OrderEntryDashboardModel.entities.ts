export interface IOrderEntryDashboardModel {
  INV_VAL: number;
  DIST_INV_VAL: number;
  BERGER_INV_VAL: number;
  TOT_INV: number;
  listOrderEntryDashboardModel: any | null;
}

export class OrderEntryDashboardModel {
  private readonly INV_VAL: number;
  private readonly DIST_INV_VAL: number;
  private readonly BERGER_INV_VAL: number;
  private readonly TOT_INV: number;
  private readonly listOrderEntryDashboardModel: any | null;

  constructor(props: IOrderEntryDashboardModel) {
    this.INV_VAL = props.INV_VAL || 0;
    this.DIST_INV_VAL = props.DIST_INV_VAL || 0;
    this.BERGER_INV_VAL = props.BERGER_INV_VAL || 0;
    this.TOT_INV = props.TOT_INV || 0;
    this.listOrderEntryDashboardModel =
      props.listOrderEntryDashboardModel || null;
  }

  public get InvVal(): number {
    return this.INV_VAL;
  }
  public get DistInvVal(): number {
    return this.DIST_INV_VAL;
  }
  public get BergerInvVal(): number {
    return this.BERGER_INV_VAL;
  }
  public get TotInv(): number {
    return this.TOT_INV;
  }
  public get ListOrderEntryDashboardModel(): any | null {
    return this.listOrderEntryDashboardModel;
  }
}

export class DashboardDistInvlvl1Response {
  private readonly dashboardList: OrderEntryDashboardModel[];

  constructor(data: any[]) {
    this.dashboardList =
      data
        .find(item => item.Key === 'Table0')
        ?.Value?.map((item: any) => new OrderEntryDashboardModel(item)) || [];
  }

  public get DashboardList(): OrderEntryDashboardModel[] {
    return this.dashboardList;
  }
}
