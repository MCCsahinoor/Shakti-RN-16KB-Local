export interface ICCDistProductSkuItem {
  sku_code: string;
  sku_desc: string;
  sku_dnp: number;
  sku_mrp: number;
  order_nop_step: number;
  sku_gst_rate: number;
  sku_discount_amt: number;
  listRetailerOrderSkuSearchNewModel: any | null;
  oes_qty: number;
}

export class CCDistProductSkuItem {
  private readonly sku_code: string = '';
  private readonly sku_desc: string = '';
  private readonly sku_dnp: number = 0;
  private readonly sku_mrp: number = 0;
  private readonly order_nop_step: number = 0;
  private readonly sku_gst_rate: number = 0;
  private readonly sku_discount_amt: number = 0;
  private readonly listRetailerOrderSkuSearchNewModel: any | null = null;
  private readonly oes_qty: number = 0;

  constructor(data: Partial<ICCDistProductSkuItem>) {
    this.sku_code = data.sku_code ?? '';
    this.sku_desc = data.sku_desc ?? '';
    this.sku_dnp = data.sku_dnp ?? 0;
    this.sku_mrp = data.sku_mrp ?? 0;
    this.order_nop_step = data.order_nop_step ?? 0;
    this.sku_gst_rate = data.sku_gst_rate ?? 0;
    this.sku_discount_amt = data.sku_discount_amt ?? 0;
    this.listRetailerOrderSkuSearchNewModel =
      data.listRetailerOrderSkuSearchNewModel ?? null;
    this.oes_qty = data.oes_qty ?? 0;
  }

  public get SkuCode(): string {
    return this.sku_code;
  }

  public get SkuDesc(): string {
    return this.sku_desc;
  }

  public get SkuDnp(): number {
    return this.sku_dnp;
  }

  public get SkuMrp(): number {
    return this.sku_mrp;
  }

  public get OrderNopStep(): number {
    return this.order_nop_step;
  }

  public get SkuGstRate(): number {
    return this.sku_gst_rate;
  }

  public get SkuDiscountAmt(): number {
    return this.sku_discount_amt;
  }

  public get ListRetailerOrderSkuSearchNewModel(): any | null {
    return this.listRetailerOrderSkuSearchNewModel;
  }

  public get OesQty(): number {
    return this.oes_qty;
  }
}

export class CCDistProductSkuResponse {
  private readonly skuList: CCDistProductSkuItem[];

  constructor(data: any[]) {
    this.skuList =
      data
        .find(item => item.Key === 'Table0')
        ?.Value?.map(
          (item: ICCDistProductSkuItem) => new CCDistProductSkuItem(item),
        ) || [];
  }

  public get SkuList(): CCDistProductSkuItem[] {
    return this.skuList;
  }
}
