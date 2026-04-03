export interface IStockBrandListItem {
  oeb_id: number;
  oeb_cat_id: number;
  oeb_desc: string;
  img: string;
  highlight_text: string;
  highlight_desc: string;
}

export class StockBrandListItem {
  private readonly oeb_id: number;
  private readonly oeb_cat_id: number;
  private readonly oeb_desc: string;
  private readonly img: string;
  private readonly highlight_text: string;
  private readonly highlight_desc: string;

  constructor(props: IStockBrandListItem) {
    this.oeb_id = props.oeb_id;
    this.oeb_cat_id = props.oeb_cat_id;
    this.oeb_desc = props.oeb_desc;
    this.img = props.img;
    this.highlight_text = props.highlight_text;
    this.highlight_desc = props.highlight_desc;
  }

  public get OebId(): number {
    return this.oeb_id;
  }
  public get OebCatId(): number {
    return this.oeb_cat_id;
  }
  public get OebDesc(): string {
    return this.oeb_desc;
  }
  public get Img(): string {
    return this.img;
  }
  public get HighlightText(): string {
    return this.highlight_text;
  }
  public get HighlightDesc(): string {
    return this.highlight_desc;
  }
}

export interface IStockBrandListResponse {
  stockBrandList: StockBrandListItem[];
}

export class StockBrandListResponse {
  private readonly stockBrandList: StockBrandListItem[];

  constructor(data: any[]) {
    this.stockBrandList =
      data
        .find(item => item.Key === 'Table0')
        ?.Value?.map((item: any) => new StockBrandListItem(item)) || [];
  }

  public get StockBrandList(): StockBrandListItem[] {
    return this.stockBrandList;
  }
}
