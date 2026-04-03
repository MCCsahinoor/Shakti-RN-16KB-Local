export interface IOrderEntryDashboard3SKUList {
  id_nop: number;
  ih_invoice_id: string;
  listOrderEntryDashboard4Model: any | null;
  sku_code: string;
  sku_desc: string;
  sku_disc: number;
  sku_dnp: number;
  sku_gst_rate: number;
}

export class OrderEntryDashboard3SKUList {
  private readonly id_nop: number;
  private readonly ih_invoice_id: string;
  private readonly listOrderEntryDashboard4Model: any | null;
  private readonly sku_code: string;
  private readonly sku_desc: string;
  private readonly sku_disc: number;
  private readonly sku_dnp: number;
  private readonly sku_gst_rate: number;

  constructor(props: IOrderEntryDashboard3SKUList) {
    this.id_nop = props.id_nop || 0;
    this.ih_invoice_id = props.ih_invoice_id || '';
    this.listOrderEntryDashboard4Model =
      props.listOrderEntryDashboard4Model || null;
    this.sku_code = props.sku_code || '';
    this.sku_desc = props.sku_desc || '';
    this.sku_disc = props.sku_disc || 0;
    this.sku_dnp = props.sku_dnp || 0;
    this.sku_gst_rate = props.sku_gst_rate || 0;
  }

  public get IdNop(): number {
    return this.id_nop;
  }

  public get IhInvoiceId(): string {
    return this.ih_invoice_id;
  }

  public get ListOrderEntryDashboard4Model(): any | null {
    return this.listOrderEntryDashboard4Model;
  }

  public get SkuCode(): string {
    return this.sku_code;
  }

  public get SkuDesc(): string {
    return this.sku_desc;
  }

  public get SkuDisc(): number {
    return this.sku_disc;
  }

  public get SkuDnp(): number {
    return this.sku_dnp;
  }

  public get SkuGstRate(): number {
    return this.sku_gst_rate;
  }
}
