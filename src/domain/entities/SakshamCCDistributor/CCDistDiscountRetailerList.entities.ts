export interface ICCDistDiscountDetailRetailerItem {
  rtlr_code: string;
  rtlr_name: string;
  listCCDistDiscountDtlsModel: any | null;
}

export class CCDistDiscountDetailRetailerItem {
  private readonly rtlr_code: string;
  private readonly rtlr_name: string;
  private readonly listCCDistDiscountDtlsModel: any | null;

  constructor(props: ICCDistDiscountDetailRetailerItem) {
    this.rtlr_code = props.rtlr_code || '';
    this.rtlr_name = props.rtlr_name || '';
    this.listCCDistDiscountDtlsModel =
      props.listCCDistDiscountDtlsModel || null;
  }

  public get RetailerCode(): string {
    return this.rtlr_code;
  }
  public get RetailerName(): string {
    return this.rtlr_name;
  }
  public get ListCCDistDiscountDtlsModel(): any | null {
    return this.listCCDistDiscountDtlsModel;
  }
}
