export interface IRetailerInvoiceDetailItem {
  id_hdr_id: string;
  id_sku_code: string;
  sku_desc: string;
  id_sku_dnp: number;
  id_sku_discount_percent: number;
  id_sku_gst_rate: number;
  id_nop: number;
  id_mr_nop: number;
  id_nop_step: number;
  listOrderEntryInvoiceRetailerGetDtlsModel: any | null;
}

export class RetailerInvoiceDetailItem {
  private readonly id_hdr_id: string;
  private readonly id_sku_code: string;
  private readonly sku_desc: string;
  private readonly id_sku_dnp: number;
  private readonly id_sku_discount_percent: number;
  private readonly id_sku_gst_rate: number;
  private readonly id_nop: number;
  private readonly id_mr_nop: number;
  private readonly id_nop_step: number;
  private readonly listOrderEntryInvoiceRetailerGetDtlsModel: any | null;

  constructor(props: IRetailerInvoiceDetailItem) {
    this.id_hdr_id = props.id_hdr_id || '';
    this.id_sku_code = props.id_sku_code || '';
    this.sku_desc = props.sku_desc || '';
    this.id_sku_dnp = props.id_sku_dnp || 0;
    this.id_sku_discount_percent = props.id_sku_discount_percent || 0;
    this.id_sku_gst_rate = props.id_sku_gst_rate || 0;
    this.id_nop = props.id_nop || 0;
    this.id_mr_nop = props.id_mr_nop || 0;
    this.id_nop_step = props.id_nop_step || 0;
    this.listOrderEntryInvoiceRetailerGetDtlsModel =
      props.listOrderEntryInvoiceRetailerGetDtlsModel || null;
  }

  public get HeaderId(): string {
    return this.id_hdr_id;
  }

  public get SkuCode(): string {
    return this.id_sku_code;
  }

  public get SkuDescription(): string {
    return this.sku_desc;
  }

  public get SkuDnp(): number {
    return this.id_sku_dnp;
  }

  public get SkuDiscountPercent(): number {
    return this.id_sku_discount_percent;
  }

  public get SkuGstRate(): number {
    return this.id_sku_gst_rate;
  }

  public get Nop(): number {
    return this.id_nop;
  }

  public get MrNop(): number {
    return this.id_mr_nop;
  }

  public get NopStep(): number {
    return this.id_nop_step;
  }

  public get ListOrderEntryInvoiceRetailerGetDtlsModel(): any | null {
    return this.listOrderEntryInvoiceRetailerGetDtlsModel;
  }

  public get HasDiscount(): boolean {
    return this.id_sku_discount_percent > 0;
  }

  public get DiscountAmount(): number {
    return (this.id_sku_dnp * this.id_sku_discount_percent) / 100;
  }

  public get FinalPrice(): number {
    return this.id_sku_dnp - this.DiscountAmount;
  }

  public get GstAmount(): number {
    return (this.FinalPrice * this.id_sku_gst_rate) / 100;
  }

  public get TotalAmount(): number {
    return this.FinalPrice + this.GstAmount;
  }

  public get TotalValue(): number {
    return this.TotalAmount * this.id_nop;
  }

  public get IsNopStepValid(): boolean {
    return this.id_nop_step > 0;
  }

  public get IsMrNopValid(): boolean {
    return this.id_mr_nop > 0;
  }
}
