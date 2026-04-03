export interface ISkuSearchItem {
  sku_code: string;
  sku_desc: string;
  sku_dnp: number;
  sku_mrp: number;
  order_nop_step: number;
  sku_gst_rate: number;
  sku_discount_amt: number;
  STK: number;
  stk_good: string;
  listRetailerOrderSkuSearchVr1Model: any | null;
}

export class SkuSearchItem {
  private readonly sku_code: string = '';
  private readonly sku_desc: string = '';
  private readonly sku_dnp: number = 0;
  private readonly sku_mrp: number = 0;
  private readonly order_nop_step: number = 0;
  private readonly sku_gst_rate: number = 0;
  private readonly sku_discount_amt: number = 0;
  private readonly STK: number = 0;
  private readonly stk_good: string = '';
  private readonly listRetailerOrderSkuSearchVr1Model: any | null = null;

  constructor(data: Partial<ISkuSearchItem>) {
    this.sku_code = data.sku_code ?? '';
    this.sku_desc = data.sku_desc ?? '';
    this.sku_dnp = data.sku_dnp ?? 0;
    this.sku_mrp = data.sku_mrp ?? 0;
    this.order_nop_step = data.order_nop_step ?? 0;
    this.sku_gst_rate = data.sku_gst_rate ?? 0;
    this.sku_discount_amt = data.sku_discount_amt ?? 0;
    this.STK = data.STK ?? 0;
    this.stk_good = data.stk_good ?? '';
    this.listRetailerOrderSkuSearchVr1Model =
      data.listRetailerOrderSkuSearchVr1Model ?? null;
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

  public get Stk(): number {
    return this.STK;
  }

  public get StkGood(): string {
    return this.stk_good;
  }

  public get ListRetailerOrderSkuSearchVr1Model(): any | null {
    return this.listRetailerOrderSkuSearchVr1Model;
  }
}

export interface ISkuSearchResponse {
  skuList: SkuSearchItem[];
}

export class SkuSearchResponse {
  private readonly skuList: SkuSearchItem[];

  constructor(data: any[]) {
    this.skuList =
      data
        .find(item => item.Key === 'Table0')
        ?.Value?.map((item: ISkuSearchItem) => new SkuSearchItem(item)) || [];
  }

  public get SkuList(): SkuSearchItem[] {
    return this.skuList;
  }
}
