export interface ICCDistProductBrandItem {
  oeb_id: number;
  oeb_cat_id: number;
  oeb_desc: string;
  img: string;
  highlight_text: string;
  highlight_desc: string;
}

export class CCDistProductBrandItem {
  private readonly oeb_id: number = 0;
  private readonly oeb_cat_id: number = 0;
  private readonly oeb_desc: string = '';
  private readonly img: string = '';
  private readonly highlight_text: string = '';
  private readonly highlight_desc: string = '';

  constructor(data: Partial<ICCDistProductBrandItem>) {
    this.oeb_id = data.oeb_id ?? 0;
    this.oeb_cat_id = data.oeb_cat_id ?? 0;
    this.oeb_desc = data.oeb_desc ?? '';
    this.img = data.img ?? '';
    this.highlight_text = data.highlight_text ?? '';
    this.highlight_desc = data.highlight_desc ?? '';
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

export class CCDistProductBrandResponse {
  private readonly brandList: CCDistProductBrandItem[];

  constructor(data: any[]) {
    this.brandList =
      data
        .find(item => item.Key === 'Table0')
        ?.Value?.map(
          (item: ICCDistProductBrandItem) => new CCDistProductBrandItem(item),
        ) || [];
  }

  public get BrandList(): CCDistProductBrandItem[] {
    return this.brandList;
  }
}
