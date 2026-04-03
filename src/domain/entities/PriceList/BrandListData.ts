export interface BrandListDataProps {
  oeb_id: number;
  oeb_cat_id: number;
  oeb_desc: string;
  img: string;
  highlight_text: '';
  highlight_desc: ' ';
}
export class BrandListData {
  private readonly oeb_id: number;
  private readonly oeb_cat_id: number;
  private readonly oeb_desc: string;
  private readonly img: string;
  private readonly highlight_text: '';
  private readonly highlight_desc: ' ';

  constructor(props: BrandListDataProps) {
    this.oeb_id = props.oeb_id;
    this.oeb_cat_id = props.oeb_cat_id;
    this.oeb_desc = props.oeb_desc;
    this.img = props.img;
    this.highlight_text = props.highlight_text;
    this.highlight_desc = props.highlight_desc;
  }

  public get BrandListDataId(): number {
    return this.oeb_id;
  }

  public get BrandListDataCatId(): number {
    return this.oeb_cat_id;
  }
  public get BrandListDataDesc(): string {
    return this.oeb_desc;
  }

  public get BrandListDataImg(): string {
    return this.img;
  }
  public get BrandListDataHighlightText(): string {
    return this.highlight_text;
  }
  public get BrandListDataHighlightDesc(): string {
    return this.highlight_desc;
  }
}
