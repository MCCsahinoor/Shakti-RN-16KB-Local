export interface ICartListItem {
  id_hdr_id: string;
  sku_code: string;
  sku_desc: string;
  sku_dnp: number;
  order_nop_step: number;
  sku_gst_rate: number;
  sku_disc: number;
  id_nop: number;
  listOrderEntryInvoiceGetDetailsModel: any | null;
}

export class CartListItem {
  private readonly id_hdr_id: string;
  private readonly sku_code: string;
  private readonly sku_desc: string;
  private readonly sku_dnp: number;
  private readonly order_nop_step: number;
  private readonly sku_gst_rate: number;
  private readonly sku_disc: number;
  private readonly id_nop: number;
  private readonly listOrderEntryInvoiceGetDetailsModel: any | null;

  constructor(props: ICartListItem) {
    this.id_hdr_id = props.id_hdr_id || '';
    this.sku_code = props.sku_code || '';
    this.sku_desc = props.sku_desc || '';
    this.sku_dnp = props.sku_dnp || 0;
    this.order_nop_step = props.order_nop_step || 0;
    this.sku_gst_rate = props.sku_gst_rate || 0;
    this.sku_disc = props.sku_disc || 0;
    this.id_nop = props.id_nop || 0;
    this.listOrderEntryInvoiceGetDetailsModel =
      props.listOrderEntryInvoiceGetDetailsModel ?? null;
  }

  public get HeaderId(): string {
    return this.id_hdr_id;
  }

  public get SkuCode(): string {
    return this.sku_code;
  }

  public get SkuDescription(): string {
    return this.sku_desc;
  }

  public get SkuDnp(): number {
    return this.sku_dnp;
  }

  public get OrderNopStep(): number {
    return this.order_nop_step;
  }

  public get SkuGstRate(): number {
    return this.sku_gst_rate;
  }

  public get SkuDiscount(): number {
    return this.sku_disc;
  }

  public get IdNop(): number {
    return this.id_nop;
  }

  public get ListOrderEntryInvoiceGetDetailsModel(): any | null {
    return this.listOrderEntryInvoiceGetDetailsModel;
  }
}
