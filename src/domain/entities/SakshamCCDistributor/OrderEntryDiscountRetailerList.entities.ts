export interface IOrderEntryDiscountDetailRetailerItem {
  rtlr_code: string;
  rtlr_name: string;
  listOrderEntryDiscountDtlsModel: any | null;
}

export class OrderEntryDiscountDetailRetailerItem {
  private readonly rtlr_code: string;
  private readonly rtlr_name: string;
  private readonly listOrderEntryDiscountDtlsModel: any | null;

  constructor(props: IOrderEntryDiscountDetailRetailerItem) {
    this.rtlr_code = props.rtlr_code || '';
    this.rtlr_name = props.rtlr_name || '';
    this.listOrderEntryDiscountDtlsModel =
      props.listOrderEntryDiscountDtlsModel || null;
  }

  public get RetailerCode(): string {
    return this.rtlr_code;
  }
  public get RetailerName(): string {
    return this.rtlr_name;
  }
  public get ListOrderEntryDiscountDtlsModel(): any | null {
    return this.listOrderEntryDiscountDtlsModel;
  }
}
