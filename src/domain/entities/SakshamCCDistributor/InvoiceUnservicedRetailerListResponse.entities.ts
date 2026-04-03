export interface IInvoiceUnservicedRetailerItem {
  dlr_dealer_code: string;
  dlr_dealer_name: string;
  ltr: number;
  kg: number;
  billing_info_yn: string;
  listInvoiceGetUnServiceRetailerListModel: any | null;
}

export class InvoiceUnservicedRetailerItem {
  private readonly dlr_dealer_code: string;
  private readonly dlr_dealer_name: string;
  private readonly ltr: number;
  private readonly kg: number;
  private readonly billing_info_yn: string;
  private readonly listInvoiceGetUnServiceRetailerListModel: any | null;

  constructor(props: IInvoiceUnservicedRetailerItem) {
    this.dlr_dealer_code = props.dlr_dealer_code || '';
    this.dlr_dealer_name = props.dlr_dealer_name || '';
    this.ltr = props.ltr || 0;
    this.kg = props.kg || 0;
    this.billing_info_yn = props.billing_info_yn || 'N';
    this.listInvoiceGetUnServiceRetailerListModel =
      props.listInvoiceGetUnServiceRetailerListModel || null;
  }

  public get DlrDealerCode(): string {
    return this.dlr_dealer_code;
  }

  public get DlrDealerName(): string {
    return this.dlr_dealer_name;
  }

  public get Ltr(): number {
    return this.ltr;
  }

  public get Kg(): number {
    return this.kg;
  }

  public get BillingInfoYN(): string {
    return this.billing_info_yn;
  }

  public get ListInvoiceGetUnServiceRetailerListModel(): any | null {
    return this.listInvoiceGetUnServiceRetailerListModel;
  }
}

export interface IInvoiceUnservicedRetailerListResponse {
  retailerList: InvoiceUnservicedRetailerItem[];
}

export class InvoiceUnservicedRetailerListResponse {
  private readonly retailerList: InvoiceUnservicedRetailerItem[];

  constructor(data: any[]) {
    this.retailerList =
      data
        .find(item => item.Key === 'Table0')
        ?.Value?.map((item: any) => new InvoiceUnservicedRetailerItem(item)) ||
      [];
  }

  public get RetailerList(): InvoiceUnservicedRetailerItem[] {
    return this.retailerList;
  }
}
