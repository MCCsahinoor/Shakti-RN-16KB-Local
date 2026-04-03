export interface IStockProductListItem {
  prd_code: string;
  prd_desc: string;
  oel_product_type_desc: string;
  shd_code: string | null;
  shd_desc: string | null;
  StockProductList: any | null;
}

export class StockProductListItem {
  private readonly prd_code: string = '';
  private readonly prd_desc: string = '';
  private readonly oel_product_type_desc: string = '';
  private readonly shd_code: string | null = null;
  private readonly shd_desc: string | null = null;
  private readonly stockProductList: any | null = null;

  constructor(data: Partial<IStockProductListItem>) {
    this.prd_code = data.prd_code ?? '';
    this.prd_desc = data.prd_desc ?? '';
    this.oel_product_type_desc = data.oel_product_type_desc ?? '';
    this.shd_code = data.shd_code ?? null;
    this.shd_desc = data.shd_desc ?? null;
    this.stockProductList = data.StockProductList ?? null;
  }

  public get PrdCode(): string {
    return this.prd_code;
  }

  public get PrdDesc(): string {
    return this.prd_desc;
  }

  public get OelProductTypeDesc(): string {
    return this.oel_product_type_desc;
  }

  public get ShdCode(): string | null {
    return this.shd_code;
  }

  public get ShdDesc(): string | null {
    return this.shd_desc;
  }

  public get StockProductList(): any | null {
    return this.stockProductList;
  }
}

export interface IStockProductListResponse {
  stockProductList: StockProductListItem[];
}

export class StockProductListResponse {
  private readonly stockProductList: StockProductListItem[];

  constructor(data: any[]) {
    this.stockProductList =
      data
        .find(item => item.Key === 'Table0')
        ?.Value?.map((item: any) => new StockProductListItem(item)) || [];
  }

  public get StockProductList(): StockProductListItem[] {
    return this.stockProductList;
  }
}
