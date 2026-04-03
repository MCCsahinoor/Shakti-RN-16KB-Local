export interface IBillToAgainstItem {
  bill_to: string;
}

export class BillToAgainstItem {
  public readonly bill_to: string;

  constructor(props: IBillToAgainstItem) {
    this.bill_to = props.bill_to || '';
  }
}

export class BillToAgainstResponse {
  private readonly billToList: BillToAgainstItem[];

  constructor(data: any[]) {
    this.billToList = Array.isArray(data)
      ? data.map((item: any) => new BillToAgainstItem(item))
      : [];
  }

  public get BillToList(): BillToAgainstItem[] {
    return this.billToList;
  }
}
