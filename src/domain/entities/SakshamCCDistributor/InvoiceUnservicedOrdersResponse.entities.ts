export interface IInvoiceUnservicedOrderItem {
  oh_id: string;
  oh_display_id: string;
  oh_confirmed_on: string;
  sku_desc: string;
  sku_code: string;
  sku_nop: number;
  sku_dnp: number;
  sku_disc_percentage: number;
  order_nop_step: number;
  sku_gst_rate: number;
  listOrderEntryInvoiceGetUnServiceListModel: any | null;
}

export class InvoiceUnservicedOrderItem {
  private readonly oh_id: string;
  private readonly oh_display_id: string;
  private readonly oh_confirmed_on: string;
  private readonly sku_desc: string;
  private readonly sku_code: string;
  private readonly sku_nop: number;
  private readonly sku_dnp: number;
  private readonly sku_disc_percentage: number;
  private readonly order_nop_step: number;
  private readonly sku_gst_rate: number;
  private readonly listOrderEntryInvoiceGetUnServiceListModel: any | null;

  constructor(props: IInvoiceUnservicedOrderItem) {
    this.oh_id = props.oh_id || '';
    this.oh_display_id = props.oh_display_id || '';
    this.oh_confirmed_on = props.oh_confirmed_on || '';
    this.sku_desc = props.sku_desc || '';
    this.sku_code = props.sku_code || '';
    this.sku_nop = props.sku_nop || 0;
    this.sku_dnp = props.sku_dnp || 0;
    this.sku_disc_percentage = props.sku_disc_percentage || 0;
    this.order_nop_step = props.order_nop_step || 0;
    this.sku_gst_rate = props.sku_gst_rate || 0;
    this.listOrderEntryInvoiceGetUnServiceListModel =
      props.listOrderEntryInvoiceGetUnServiceListModel || null;
  }

  public get OhId(): string {
    return this.oh_id;
  }

  public get OhDisplayId(): string {
    return this.oh_display_id;
  }

  public get OhConfirmedOn(): string {
    return this.oh_confirmed_on;
  }

  public get SkuDesc(): string {
    return this.sku_desc;
  }

  public get SkuCode(): string {
    return this.sku_code;
  }

  public get SkuNop(): number {
    return this.sku_nop;
  }

  public get SkuDnp(): number {
    return this.sku_dnp;
  }

  public get SkuDiscPercentage(): number {
    return this.sku_disc_percentage;
  }

  public get OrderNopStep(): number {
    return this.order_nop_step;
  }

  public get SkuGstRate(): number {
    return this.sku_gst_rate;
  }

  public get ListOrderEntryInvoiceGetUnServiceListModel(): any | null {
    return this.listOrderEntryInvoiceGetUnServiceListModel;
  }
}

export interface IInvoiceUnservicedOrdersResponse {
  orderList: InvoiceUnservicedOrderItem[];
}

export class InvoiceUnservicedOrdersResponse {
  private readonly orderList: InvoiceUnservicedOrderItem[];

  constructor(data: any[]) {
    this.orderList =
      data
        .find(item => item.Key === 'Table0')
        ?.Value?.map((item: any) => new InvoiceUnservicedOrderItem(item)) || [];
  }

  public get OrderList(): InvoiceUnservicedOrderItem[] {
    return this.orderList;
  }
}
