export interface ICCDistDespatchCartListItem {
  id_hdr_id: number;
  sku_code: string;
  sku_desc: string;
  id_sku_dnp: number | null;
  sku_dnp: number;
  order_nop_step: number;
  sku_gst_rate: number;
  sku_disc: number;
  id_nop: number;
  id_mr_nop: number;
  CCOrderEntryDistInvoiceDtlList: any | null;
}

export class CCDistDespatchCartListItem implements ICCDistDespatchCartListItem {
  public readonly id_hdr_id: number;
  public readonly sku_code: string;
  public readonly sku_desc: string;
  public readonly id_sku_dnp: number | null;
  public readonly sku_dnp: number;
  public readonly order_nop_step: number;
  public readonly sku_gst_rate: number;
  public readonly sku_disc: number;
  public readonly id_nop: number;
  public readonly id_mr_nop: number;
  public readonly CCOrderEntryDistInvoiceDtlList: any | null;

  constructor(props: ICCDistDespatchCartListItem) {
    this.id_hdr_id = props.id_hdr_id ?? 0;
    this.sku_code = props.sku_code ?? '';
    this.sku_desc = props.sku_desc ?? '';
    this.id_sku_dnp = props.id_sku_dnp ?? null;
    this.sku_dnp = props.sku_dnp ?? 0;
    this.order_nop_step = props.order_nop_step ?? 0;
    this.sku_gst_rate = props.sku_gst_rate ?? 0;
    this.sku_disc = props.sku_disc ?? 0;
    this.id_nop = props.id_nop ?? 0;
    this.id_mr_nop = props.id_mr_nop ?? 0;
    this.CCOrderEntryDistInvoiceDtlList =
      props.CCOrderEntryDistInvoiceDtlList ?? null;
  }

  get IdHdrId(): number {
    return this.id_hdr_id;
  }
  get SkuCode(): string {
    return this.sku_code;
  }
  get SkuDesc(): string {
    return this.sku_desc;
  }
  get IdSkuDnp(): number | null {
    return this.id_sku_dnp;
  }
  get SkuDnp(): number {
    return this.sku_dnp;
  }
  get OrderNopStep(): number {
    return this.order_nop_step;
  }
  get SkuGstRate(): number {
    return this.sku_gst_rate;
  }
  get SkuDisc(): number {
    return this.sku_disc;
  }
  get IdNop(): number {
    return this.id_nop;
  }
  get IdMrNop(): number {
    return this.id_mr_nop;
  }
  get OrderEntryDistInvoiceDtlList(): any | null {
    return this.CCOrderEntryDistInvoiceDtlList;
  }
}
