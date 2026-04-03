export interface ICCDistOrderEntryDetailItem {
  od_sku_code: string;
  od_sku_dnp: number;
  od_sku_mrp: number;
  od_sku_discount_percent: number;
  od_sku_gst_rate: number;
  od_nop_rtlr: number;
  od_nop_dist: number;
  order_nop_step: number;
  sku_desc: string;
  sku_discount_per_nop: number;
}

export class CCDistOrderEntryDetailItem {
  private readonly od_sku_code: string;
  private readonly od_sku_dnp: number;
  private readonly od_sku_mrp: number;
  private readonly od_sku_discount_percent: number;
  private readonly od_sku_gst_rate: number;
  private readonly od_nop_rtlr: number;
  private readonly od_nop_dist: number;
  private readonly order_nop_step: number;
  private readonly sku_desc: string;
  private readonly sku_discount_per_nop: number;

  constructor(props: ICCDistOrderEntryDetailItem) {
    this.od_sku_code = props.od_sku_code;
    this.od_sku_dnp = props.od_sku_dnp;
    this.od_sku_mrp = props.od_sku_mrp;
    this.od_sku_discount_percent = props.od_sku_discount_percent;
    this.od_sku_gst_rate = props.od_sku_gst_rate;
    this.od_nop_rtlr = props.od_nop_rtlr;
    this.od_nop_dist = props.od_nop_dist;
    this.order_nop_step = props.order_nop_step;
    this.sku_desc = props.sku_desc;
    this.sku_discount_per_nop = props.sku_discount_per_nop;
  }

  public get OdSkuCode(): string {
    return this.od_sku_code;
  }

  public get OdSkuDnp(): number {
    return this.od_sku_dnp;
  }

  public get OdSkuMrp(): number {
    return this.od_sku_mrp;
  }

  public get OdSkuDiscountPercent(): number {
    return this.od_sku_discount_percent;
  }

  public get OdSkuGstRate(): number {
    return this.od_sku_gst_rate;
  }

  public get OdNopRtlr(): number {
    return this.od_nop_rtlr;
  }

  public get OdNopDist(): number {
    return this.od_nop_dist;
  }

  public get OrderNopStep(): number {
    return this.order_nop_step;
  }

  public get SkuDesc(): string {
    return this.sku_desc;
  }

  public get SkuDiscountPerNop(): number {
    return this.sku_discount_per_nop;
  }
}
