export interface IInvoiceHeader {
  dist_code: string;
  application_invoice_yn: string;
  series: string;
  start_no: number;
  logo: string;
  listOrderEntryDistConfigureGetDetailsModel: any | null;
}

export class InvoiceHeader {
  private readonly dist_code: string;
  private readonly application_invoice_yn: string;
  private readonly series: string;
  private readonly start_no: number;
  private readonly logo: string;
  private readonly listOrderEntryDistConfigureGetDetailsModel: any | null;

  constructor(props: IInvoiceHeader) {
    this.dist_code = props.dist_code || '';
    this.application_invoice_yn = props.application_invoice_yn || '';
    this.series = props.series || '';
    this.start_no = props.start_no || 0;
    this.logo = props.logo || '';
    this.listOrderEntryDistConfigureGetDetailsModel =
      props.listOrderEntryDistConfigureGetDetailsModel ?? null;
  }

  public get DistCode(): string {
    return this.dist_code;
  }
  public get ApplicationInvoiceYN(): string {
    return this.application_invoice_yn;
  }
  public get Series(): string {
    return this.series;
  }
  public get StartNo(): number {
    return this.start_no;
  }
  public get Logo(): string {
    return this.logo;
  }
  public get ListOrderEntryDistConfigureGetDetailsModel(): any | null {
    return this.listOrderEntryDistConfigureGetDetailsModel;
  }
}
