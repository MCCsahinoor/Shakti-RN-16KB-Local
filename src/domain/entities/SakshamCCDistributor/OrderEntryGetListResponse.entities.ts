export interface IOrderEntryGetListDetails {
  oh_id: number;
  oh_display_id: string;
  oh_status: string;
  oh_status_desc: string;
  tot_item: number;
  ord_val: number;
  dlr_dealer_code: string | null;
  dlr_dealer_name: string | null;
  oh_dist_code: string | null;
  ltr: number | null;
  kg: number | null;
  billing_info_yn: string | null;
  CCOrderList: any;
}

export class OrderEntryGetListDetails {
  private readonly oh_id: number;
  private readonly oh_display_id: string;
  private readonly oh_status: string;
  private readonly oh_status_desc: string;
  private readonly tot_item: number;
  private readonly ord_val: number;
  private readonly dlr_dealer_code: string | null;
  private readonly dlr_dealer_name: string | null;
  private readonly oh_dist_code: string | null;
  private readonly ltr: number | null;
  private readonly kg: number | null;
  private readonly billing_info_yn: string | null;
  private readonly CCOrderList: any;

  constructor(props: IOrderEntryGetListDetails) {
    this.oh_id = props.oh_id;
    this.oh_display_id = props.oh_display_id;
    this.oh_status = props.oh_status;
    this.oh_status_desc = props.oh_status_desc;
    this.tot_item = props.tot_item;
    this.ord_val = props.ord_val;
    this.dlr_dealer_code = props.dlr_dealer_code;
    this.dlr_dealer_name = props.dlr_dealer_name;
    this.oh_dist_code = props.oh_dist_code;
    this.ltr = props.ltr;
    this.kg = props.kg;
    this.billing_info_yn = props.billing_info_yn;
    this.CCOrderList = props.CCOrderList;
  }

  public get OhId(): number {
    return this.oh_id;
  }
  public get OhDisplayId(): string {
    return this.oh_display_id;
  }
  public get OhStatus(): string {
    return this.oh_status;
  }
  public get OhStatusDesc(): string {
    return this.oh_status_desc;
  }
  public get TotItem(): number {
    return this.tot_item;
  }
  public get OrdVal(): number {
    return this.ord_val;
  }
  public get DlrDealerCode(): string | null {
    return this.dlr_dealer_code;
  }
  public get DlrDealerName(): string | null {
    return this.dlr_dealer_name;
  }
  public get OhDistCode(): string | null {
    return this.oh_dist_code;
  }
  public get Ltr(): number | null {
    return this.ltr;
  }
  public get Kg(): number | null {
    return this.kg;
  }
  public get BillingInfoYn(): string | null {
    return this.billing_info_yn;
  }
  public get OrderList(): any {
    return this.CCOrderList;
  }
}

export class OrderEntryGetListResponse {
  private readonly orderList: OrderEntryGetListDetails[];

  constructor(data: any[]) {
    this.orderList =
      data
        .find(item => item.Key === 'Table0')
        ?.Value?.map(
          (item: IOrderEntryGetListDetails) =>
            new OrderEntryGetListDetails(item),
        ) || [];
  }

  public get OrderList(): OrderEntryGetListDetails[] {
    return this.orderList;
  }
}
