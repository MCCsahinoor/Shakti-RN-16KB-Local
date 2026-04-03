export interface IInvoiceSearchSKUItem {
  sku_code: string;
  sku_desc: string;
  sku_dnp: number;
  sku_mrp: number | null;
  order_nop_step: number;
  sku_gst_rate: number;
  sku_disc: number;
  listRetailerOrderSkuSearchNewModel: any | null;
}

export class InvoiceSearchSKUItem {
  private readonly sku_code: string = '';
  private readonly sku_desc: string = '';
  private readonly sku_dnp: number = 0;
  private readonly sku_mrp: number | null = null;
  private readonly order_nop_step: number = 0;
  private readonly sku_gst_rate: number = 0;
  private readonly sku_disc: number = 0;
  private readonly listRetailerOrderSkuSearchNewModel: any | null = null;

  constructor(data: Partial<IInvoiceSearchSKUItem>) {
    this.sku_code = data.sku_code ?? '';
    this.sku_desc = data.sku_desc ?? '';
    this.sku_dnp = data.sku_dnp ?? 0;
    this.sku_mrp = data.sku_mrp ?? null;
    this.order_nop_step = data.order_nop_step ?? 0;
    this.sku_gst_rate = data.sku_gst_rate ?? 0;
    this.sku_disc = data.sku_disc ?? 0;
    this.listRetailerOrderSkuSearchNewModel =
      data.listRetailerOrderSkuSearchNewModel ?? null;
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

  public get SkuMrp(): number | null {
    return this.sku_mrp;
  }

  public get OrderNopStep(): number {
    return this.order_nop_step;
  }

  public get SkuGstRate(): number {
    return this.sku_gst_rate;
  }

  public get SkuDiscountAmt(): number {
    return this.sku_disc;
  }

  public get ListRetailerOrderSkuSearchNewModel(): any | null {
    return this.listRetailerOrderSkuSearchNewModel;
  }
}

export interface IInvoiceSearchSKUResponse {
  skuList: InvoiceSearchSKUItem[];
}

export class InvoiceSearchSKUResponse {
  private readonly skuList: InvoiceSearchSKUItem[];

  constructor(data: any[]) {
    this.skuList =
      data
        .find(item => item.Key === 'Table0')
        ?.Value?.map(
          (item: IInvoiceSearchSKUItem) => new InvoiceSearchSKUItem(item),
        ) || [];
  }

  public get SkuList(): InvoiceSearchSKUItem[] {
    return this.skuList;
  }
}
