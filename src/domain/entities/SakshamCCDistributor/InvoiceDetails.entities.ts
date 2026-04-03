export interface IInvoiceDetails {
  rtlr_name: string;
  dist_code: string;
  rtlr_code: string;
  payment_term: number;
  auto_approve_yn: string;
  auto_approve_val_upto: number | null;
  listOrderEntryDistConfigureGetDtlsModel: any | null;
}

export class InvoiceDetails {
  private readonly rtlr_name: string;
  private readonly dist_code: string;
  private readonly rtlr_code: string;
  private readonly payment_term: number;
  private readonly auto_approve_yn: string;
  private readonly auto_approve_val_upto: number | null;
  private readonly listOrderEntryDistConfigureGetDtlsModel: any | null;

  constructor(props: IInvoiceDetails) {
    this.rtlr_name = props.rtlr_name || '';
    this.dist_code = props.dist_code || '';
    this.rtlr_code = props.rtlr_code || '';
    this.payment_term = props.payment_term || 0;
    this.auto_approve_yn = props.auto_approve_yn || '';
    this.auto_approve_val_upto = props.auto_approve_val_upto ?? null;
    this.listOrderEntryDistConfigureGetDtlsModel =
      props.listOrderEntryDistConfigureGetDtlsModel ?? null;
  }

  public get RetailerName(): string {
    return this.rtlr_name;
  }
  public get DistributorCode(): string {
    return this.dist_code;
  }
  public get RetailerCode(): string {
    return this.rtlr_code;
  }
  public get PaymentTerm(): number {
    return this.payment_term;
  }
  public get AutoApproveYN(): string {
    return this.auto_approve_yn;
  }
  public get AutoApproveValUpto(): number | null {
    return this.auto_approve_val_upto;
  }
  public get ListOrderEntryDistConfigureGetDtlsModel(): any | null {
    return this.listOrderEntryDistConfigureGetDtlsModel;
  }
}
