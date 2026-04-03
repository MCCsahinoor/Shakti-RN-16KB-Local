export interface IStockCatListItem {
  cg_id: number;
  cg_name: string;
  oec_id: number;
  oec_desc: string;
  img: string;
}

export class StockCatListItem {
  private readonly cg_id: number;
  private readonly cg_name: string;
  private readonly oec_id: number;
  private readonly oec_desc: string;
  private readonly img: string;

  constructor(props: IStockCatListItem) {
    this.cg_id = props.cg_id;
    this.cg_name = props.cg_name;
    this.oec_id = props.oec_id;
    this.oec_desc = props.oec_desc;
    this.img = props.img;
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

export interface IStockCatListResponse {
  stockCatList: StockCatListItem[];
}

export class StockCatListResponse {
  private readonly stockCatList: StockCatListItem[];

  constructor(data: any[]) {
    this.stockCatList =
      data
        .find(item => item.Key === 'Table0')
        ?.Value?.map((item: any) => new StockCatListItem(item)) || [];
  }

  public get StockCatList(): StockCatListItem[] {
    return this.stockCatList;
  }
}
