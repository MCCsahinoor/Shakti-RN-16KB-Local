export interface ISakshamOrderListItem {
  oh_id: string;
  oh_display_id: string;
  oh_status: string;
  oh_status_desc: string;
  tot_item: number;
  ord_val: number;
  listRetailerOrderListModel: any | null;
  listRetailerOrderListDtlsModel: any | null;
}

export interface ISakshamOrderCreditItem {
  cr: number;
}

export class SakshamOrderListItem {
  private readonly oh_id: string;
  private readonly oh_display_id: string;
  private readonly oh_status: string;
  private readonly oh_status_desc: string;
  private readonly tot_item: number;
  private readonly ord_val: number;
  private readonly listRetailerOrderListModel: any | null;
  private readonly listRetailerOrderListDtlsModel: any | null;

  constructor(props: ISakshamOrderListItem) {
    this.oh_id = props.oh_id || '';
    this.oh_display_id = props.oh_display_id || '';
    this.oh_status = props.oh_status || '';
    this.oh_status_desc = props.oh_status_desc || '';
    this.tot_item = props.tot_item || 0;
    this.ord_val = props.ord_val || 0;
    this.listRetailerOrderListModel = props.listRetailerOrderListModel || null;
    this.listRetailerOrderListDtlsModel =
      props.listRetailerOrderListDtlsModel || null;
  }

  public get OrderId(): string {
    return this.oh_id;
  }

  public get OrderDisplayId(): string {
    return this.oh_display_id;
  }

  public get OrderStatus(): string {
    return this.oh_status;
  }

  public get OrderStatusDesc(): string {
    return this.oh_status_desc;
  }

  public get TotalItems(): number {
    return this.tot_item;
  }

  public get OrderValue(): number {
    return this.ord_val;
  }

  public get RetailerOrderListModel(): any | null {
    return this.listRetailerOrderListModel;
  }

  public get RetailerOrderListDtlsModel(): any | null {
    return this.listRetailerOrderListDtlsModel;
  }
}

export class SakshamOrderCreditItem {
  private readonly cr: number;

  constructor(props: ISakshamOrderCreditItem) {
    this.cr = props.cr || 0;
  }

  public get Credit(): number {
    return this.cr;
  }
}

export interface ISakshamOrderListResponse {
  orderList: SakshamOrderListItem[];
  creditList: SakshamOrderCreditItem[];
}

export class SakshamOrderListResponse {
  private readonly orderList: SakshamOrderListItem[];
  private readonly creditList: SakshamOrderCreditItem[];

  constructor(data: any[]) {
    this.orderList =
      data
        .find(item => item.Key === 'Table0')
        ?.Value?.map(
          (item: ISakshamOrderListItem) => new SakshamOrderListItem(item),
        ) || [];

    this.creditList =
      data
        .find(item => item.Key === 'Table1')
        ?.Value?.map(
          (item: ISakshamOrderCreditItem) => new SakshamOrderCreditItem(item),
        ) || [];
  }

  public get OrderList(): SakshamOrderListItem[] {
    return this.orderList;
  }

  public get CreditList(): SakshamOrderCreditItem[] {
    return this.creditList;
  }
}
