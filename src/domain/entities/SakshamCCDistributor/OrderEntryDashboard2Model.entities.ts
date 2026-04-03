export interface IOrderEntryDashboard2Model {
  ih_dist_code: string;
  ih_retailer_code: string;
  dlr_dealer_name: string;
  INV_VAL: number;
  DIST_INV_VAL: number;
  BERGER_INV_VAL: number;
  TOT_INV: number;
  listOrderEntryDashboard2Model: any | null;
}

export class OrderEntryDashboard2Model {
  private readonly ih_dist_code: string;
  private readonly ih_retailer_code: string;
  private readonly dlr_dealer_name: string;
  private readonly INV_VAL: number;
  private readonly DIST_INV_VAL: number;
  private readonly BERGER_INV_VAL: number;
  private readonly TOT_INV: number;
  private readonly listOrderEntryDashboard2Model: any | null;

  constructor(props: IOrderEntryDashboard2Model) {
    this.ih_dist_code = props.ih_dist_code;
    this.ih_retailer_code = props.ih_retailer_code;
    this.dlr_dealer_name = props.dlr_dealer_name;
    this.INV_VAL = props.INV_VAL || 0;
    this.DIST_INV_VAL = props.DIST_INV_VAL || 0;
    this.BERGER_INV_VAL = props.BERGER_INV_VAL || 0;
    this.TOT_INV = props.TOT_INV || 0;
    this.listOrderEntryDashboard2Model =
      props.listOrderEntryDashboard2Model || null;
  }

  public get IhDistCode(): string {
    return this.ih_dist_code;
  }
  public get IhRetailerCode(): string {
    return this.ih_retailer_code;
  }
  public get DlrDealerName(): string {
    return this.dlr_dealer_name;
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
  public get ListOrderEntryDashboard2Model(): any | null {
    return this.listOrderEntryDashboard2Model;
  }
}

export class DashboardDistInvlvl2Response {
  private readonly dashboardList: OrderEntryDashboard2Model[];

  constructor(data: any[]) {
    this.dashboardList =
      data
        .find(item => item.Key === 'Table0')
        ?.Value?.map((item: any) => new OrderEntryDashboard2Model(item)) || [];
  }

  public get DashboardList(): OrderEntryDashboard2Model[] {
    return this.dashboardList;
  }
}
