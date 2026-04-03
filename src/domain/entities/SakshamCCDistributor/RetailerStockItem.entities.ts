export interface IRetailerStockItem {
  depot_code: string;
  dealer_code: string;
  dealer_name: string;
  stock_date: string;
  listStockEntryModel: any | null;
}

export class RetailerStockItem {
  private readonly depot_code: string;
  private readonly dealer_code: string;
  private readonly dealer_name: string;
  private readonly stock_date: string;
  private readonly listStockEntryModel: any | null;

  constructor(props: IRetailerStockItem) {
    this.depot_code = props.depot_code || '';
    this.dealer_code = props.dealer_code || '';
    this.dealer_name = props.dealer_name || '';
    this.stock_date = props.stock_date || '';
    this.listStockEntryModel = props.listStockEntryModel || null;
  }

  public get DepotCode(): string {
    return this.depot_code;
  }

  public get DealerCode(): string {
    return this.dealer_code;
  }

  public get DealerName(): string {
    return this.dealer_name;
  }

  public get StockDate(): string {
    return this.stock_date;
  }

  public get ListStockEntryModel(): any | null {
    return this.listStockEntryModel;
  }
}
