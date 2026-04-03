export interface ICCDistProductCatgItem {
  cg_id: number;
  cg_name: string;
  oec_id: number;
  oec_desc: string;
  img: string;
}

export class CCDistProductCatgItem {
  private readonly cg_id: number = 0;
  private readonly cg_name: string = '';
  private readonly oec_id: number = 0;
  private readonly oec_desc: string = '';
  private readonly img: string = '';

  constructor(data: Partial<ICCDistProductCatgItem>) {
    this.cg_id = data.cg_id ?? 0;
    this.cg_name = data.cg_name ?? '';
    this.oec_id = data.oec_id ?? 0;
    this.oec_desc = data.oec_desc ?? '';
    this.img = data.img ?? '';
  }

  public get CgId(): number {
    return this.cg_id;
  }

  public get CgName(): string {
    return this.cg_name;
  }

  public get OecId(): number {
    return this.oec_id;
  }

  public get OecDesc(): string {
    return this.oec_desc;
  }

  public get Img(): string {
    return this.img;
  }
}

export class CCDistProductCatgResponse {
  private readonly productCatgList: CCDistProductCatgItem[];

  constructor(data: any[]) {
    this.productCatgList =
      data
        .find(item => item.Key === 'Table0')
        ?.Value?.map(
          (item: ICCDistProductCatgItem) => new CCDistProductCatgItem(item),
        ) || [];
  }

  public get ProductCatgList(): CCDistProductCatgItem[] {
    return this.productCatgList;
  }
}
