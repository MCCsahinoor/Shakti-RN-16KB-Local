export interface IStockDetailsItem {
  bc_name: string;
  bm_name: string;
  sed_stock_desc: string;
  sed_range_desc: string;
  listStockEntryDtlModel: any | null;
}

export class StockDetailsItem {
  private readonly bc_name: string;
  private readonly bm_name: string;
  private readonly sed_stock_desc: string;
  private readonly sed_range_desc: string;
  private readonly listStockEntryDtlModel: any | null;

  constructor(props: IStockDetailsItem) {
    this.bc_name = props.bc_name || '';
    this.bm_name = props.bm_name || '';
    this.sed_stock_desc = props.sed_stock_desc || '';
    this.sed_range_desc = props.sed_range_desc || '';
    this.listStockEntryDtlModel = props.listStockEntryDtlModel || null;
  }

  public get BcName(): string {
    return this.bc_name;
  }

  public get BmName(): string {
    return this.bm_name;
  }

  public get SedStockDesc(): string {
    return this.sed_stock_desc;
  }

  public get SedRangeDesc(): string {
    return this.sed_range_desc;
  }

  public get ListStockEntryDtlModel(): any | null {
    return this.listStockEntryDtlModel;
  }
}
