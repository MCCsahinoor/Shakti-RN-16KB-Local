export interface IOrderDetails {
  od_sku_code: string;
  sku_id: string;
  od_sku_dnp: number;
  od_sku_mrp: number;
  od_sku_discount_percent: number;
  od_sku_gst_rate: number;
  od_nop_rtlr: number;
  od_nop_dist: number;
  order_nop_step: number;
  sku_desc: string;
  sku_discount_per_nop: number;
  STK: number;
}

export class OrderDetails {
  public readonly od_sku_code: string;
  public readonly sku_id: string;
  public readonly od_sku_dnp: number;
  public readonly od_sku_mrp: number;
  public readonly od_sku_discount_percent: number;
  public readonly od_sku_gst_rate: number;
  public readonly od_nop_rtlr: number;
  public readonly od_nop_dist: number;
  public readonly order_nop_step: number;
  public readonly sku_desc: string;
  public readonly sku_discount_per_nop: number;
  public readonly STK: number;

  constructor(props: IOrderDetails) {
    this.od_sku_code = props.od_sku_code || '';
    this.sku_id = props.sku_id || '';
    this.od_sku_dnp = props.od_sku_dnp || 0;
    this.od_sku_mrp = props.od_sku_mrp || 0;
    this.od_sku_discount_percent = props.od_sku_discount_percent || 0;
    this.od_sku_gst_rate = props.od_sku_gst_rate || 0;
    this.od_nop_rtlr = props.od_nop_rtlr || 0;
    this.od_nop_dist = props.od_nop_dist || 0;
    this.order_nop_step = props.order_nop_step || 0;
    this.sku_desc = props.sku_desc || '';
    this.sku_discount_per_nop = props.sku_discount_per_nop || 0;
    this.STK = props.STK || 0;
  }
}
