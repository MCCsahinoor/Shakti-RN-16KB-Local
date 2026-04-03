export interface IDistPendingRtlrDetails {
  depot_code: string;
  dealer_code: string;
  dealer_name: string;
  cr: number;
  os: number;
  tot_order: number;
  order_val: number;
  listPendingRetailerListModel: any | null;
}

export class DistPendingRtlrDetails {
  private readonly depot_code: string;
  private readonly dealer_code: string;
  private readonly dealer_name: string;
  private readonly cr: number;
  private readonly os: number;
  private readonly tot_order: number;
  private readonly order_val: number;
  private readonly listPendingRetailerListModel: any | null;

  constructor(props: IDistPendingRtlrDetails) {
    this.depot_code = props.depot_code;
    this.dealer_code = props.dealer_code;
    this.dealer_name = props.dealer_name;
    this.cr = props.cr;
    this.os = props.os;
    this.tot_order = props.tot_order;
    this.order_val = props.order_val;
    this.listPendingRetailerListModel = props.listPendingRetailerListModel;
  }

  public get DepotCode(): string {
    return this.depot_code;
  }
  public get DealerCode(): string {
    return this.dealer_code;
  }
  public get DealerName(): string {
    return this.dealer_name;
  }
  public get Cr(): number {
    return this.cr;
  }
  public get Os(): number {
    return this.os;
  }
  public get TotOrder(): number {
    return this.tot_order;
  }
  public get OrderVal(): number {
    return this.order_val;
  }
  public get ListPendingRetailerListModel(): any | null {
    return this.listPendingRetailerListModel;
  }
}

export class DistPendingRtlrResponse {
  private readonly retailerList: DistPendingRtlrDetails[];

  constructor(data: any[]) {
    this.retailerList =
      data
        .find(item => item.Key === 'Table0')
        ?.Value?.map(
          (item: IDistPendingRtlrDetails) => new DistPendingRtlrDetails(item),
        ) || [];
  }

  public get RetailerList(): DistPendingRtlrDetails[] {
    return this.retailerList;
  }
}
