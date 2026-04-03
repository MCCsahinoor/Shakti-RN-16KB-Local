export interface IGetBilltoDetails {
  code: string;
  val: string;
  dlr_bill_to: number;
  org_code: string;
  org_name: string;
  listBillTo: any | null;
}

export class BilltoListItem {
  private readonly code: string;
  private readonly val: string;
  private readonly dlr_bill_to: number;
  private readonly org_code: string;
  private readonly org_name: string;
  private readonly listBillTo: any | null;

  constructor(props: IGetBilltoDetails) {
    this.code = props.code;
    this.val = props.val;
    this.dlr_bill_to = props.dlr_bill_to;
    this.org_code = props.org_code;
    this.org_name = props.org_name;
    this.listBillTo = props.listBillTo;
  }

  public get Code(): string {
    return this.code;
  }
  public get Val(): string {
    return this.val;
  }
  public get DlrBillTo(): number {
    return this.dlr_bill_to;
  }
  public get OrgCode(): string {
    return this.org_code;
  }
  public get OrgName(): string {
    return this.org_name;
  }
  public get ListBillTo(): any | null {
    return this.listBillTo;
  }
}

export class GetBilltoResponse {
  private readonly billToList: BilltoListItem[];

  constructor(data: any[]) {
    this.billToList =
      data
        .find(item => item.Key === 'Table0')
        ?.Value?.map((item: IGetBilltoDetails) => new BilltoListItem(item)) ||
      [];
  }

  public get BillToList(): BilltoListItem[] {
    return this.billToList;
  }
}
