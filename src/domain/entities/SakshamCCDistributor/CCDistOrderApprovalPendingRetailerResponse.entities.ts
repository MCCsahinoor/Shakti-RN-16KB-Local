export interface ICCDistOrderApprovalPendingRetailerDetails {
  sd_id: number;
  depot_code: string;
  dealer_name: string;
  tot_order: number;
  order_val: number;
}

export class CCDistOrderApprovalPendingRetailerDetails {
  private readonly sd_id: number;
  private readonly depot_code: string;
  private readonly dealer_name: string;
  private readonly tot_order: number;
  private readonly order_val: number;

  constructor(props: ICCDistOrderApprovalPendingRetailerDetails) {
    this.sd_id = props.sd_id;
    this.depot_code = props.depot_code;
    this.dealer_name = props.dealer_name;
    this.tot_order = props.tot_order;
    this.order_val = props.order_val;
  }

  public get SdId(): number {
    return this.sd_id;
  }
  public get DepotCode(): string {
    return this.depot_code;
  }
  public get DealerName(): string {
    return this.dealer_name;
  }
  public get TotOrder(): number {
    return this.tot_order;
  }
  public get OrderVal(): number {
    return this.order_val;
  }
}

export class OrderApprovalPendingRetailerResponse {
  private readonly retailerList: CCDistOrderApprovalPendingRetailerDetails[];

  constructor(data: any[]) {
    this.retailerList =
      data
        .find(item => item.Key === 'Table0')
        ?.Value?.map(
          (item: ICCDistOrderApprovalPendingRetailerDetails) =>
            new CCDistOrderApprovalPendingRetailerDetails(item),
        ) || [];
  }

  public get RetailerList(): CCDistOrderApprovalPendingRetailerDetails[] {
    return this.retailerList;
  }
}
