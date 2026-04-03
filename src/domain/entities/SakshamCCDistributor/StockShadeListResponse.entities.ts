export interface IStockShadeListItem {
  prd_code: string;
  prd_desc: string;
  oel_product_type_desc: string | null;
  shd_code: string;
  shd_desc: string;
  StockProductList: any | null;
}

export class StockShadeListItem {
  private readonly prd_code: string = '';
  private readonly prd_desc: string = '';
  private readonly oel_product_type_desc: string | null = null;
  private readonly shd_code: string = '';
  private readonly shd_desc: string = '';
  private readonly stockProductList: any | null = null;

  constructor(data: Partial<IStockShadeListItem>) {
    this.prd_code = data.prd_code ?? '';
    this.prd_desc = data.prd_desc ?? '';
    this.oel_product_type_desc = data.oel_product_type_desc ?? null;
    this.shd_code = data.shd_code ?? '';
    this.shd_desc = data.shd_desc ?? '';
    this.stockProductList = data.StockProductList ?? null;
  }

  public get PrdCode(): string {
    return this.prd_code;
  }

  public get PrdDesc(): string {
    return this.prd_desc;
  }

  public get OelProductTypeDesc(): string | null {
    return this.oel_product_type_desc;
  }

  public get ShdCode(): string {
    return this.shd_code;
  }

  public get ShdDesc(): string {
    return this.shd_desc;
  }

  public get StockProductList(): any | null {
    return this.stockProductList;
  }
}

export interface IStockShadeListResponse {
  stockShadeList: StockShadeListItem[];
}

export class StockShadeListResponse {
  private readonly stockShadeList: StockShadeListItem[];

  constructor(data: any[]) {
    this.stockShadeList =
      data
        .find(item => item.Key === 'Table0')
        ?.Value?.map((item: any) => new StockShadeListItem(item)) || [];
  }

  public get StockShadeList(): StockShadeListItem[] {
    return this.stockShadeList;
  }
}
