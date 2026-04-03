export interface IRetailerStockDetailsItem {
  depot_code: string;
  depot_name: string;
  dealer_code: string;
  delaer_name: string;
  created_date: string;
}

export class RetailerStockDetailsItem {
  private readonly depot_code: string;
  private readonly depot_name: string;
  private readonly dealer_code: string;
  private readonly delaer_name: string;
  private readonly created_date: string;

  constructor(props: IRetailerStockDetailsItem) {
    this.depot_code = props.depot_code || '';
    this.depot_name = props.depot_name || '';
    this.dealer_code = props.dealer_code || '';
    this.delaer_name = props.delaer_name || '';
    this.created_date = props.created_date || '';
  }

  public get DepotCode(): string {
    return this.depot_code;
  }

  public get DepotName(): string {
    return this.depot_name;
  }

  public get DealerCode(): string {
    return this.dealer_code;
  }

  public get DealerName(): string {
    return this.delaer_name;
  }

  public get CreatedDate(): string {
    return this.created_date;
  }
}
