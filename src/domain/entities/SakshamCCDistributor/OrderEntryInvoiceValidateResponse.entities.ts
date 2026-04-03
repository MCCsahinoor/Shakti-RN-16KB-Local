export interface IOrderEntryInvoiceValidateItem {
  billing_info_cnt: number;
  rebate_cnt: number;
  inv_config_cnt: number;
  oder_entry_yn: string;
  listOrderEntryValidateModel: any | null;
}

export class OrderEntryInvoiceValidateItem {
  private readonly billing_info_cnt: number;
  private readonly rebate_cnt: number;
  private readonly inv_config_cnt: number;
  private readonly oder_entry_yn: string;
  private readonly listOrderEntryValidateModel: any | null;

  constructor(props: IOrderEntryInvoiceValidateItem) {
    this.billing_info_cnt = props.billing_info_cnt || 0;
    this.rebate_cnt = props.rebate_cnt || 0;
    this.inv_config_cnt = props.inv_config_cnt || 0;
    this.oder_entry_yn = props.oder_entry_yn || '';
    this.listOrderEntryValidateModel =
      props.listOrderEntryValidateModel || null;
  }

  public get BillingInfoCnt(): number {
    return this.billing_info_cnt;
  }

  public get RebateCnt(): number {
    return this.rebate_cnt;
  }

  public get InvConfigCnt(): number {
    return this.inv_config_cnt;
  }

  public get OrderEntryYn(): string {
    return this.oder_entry_yn;
  }

  public get ListOrderEntryValidateModel(): any | null {
    return this.listOrderEntryValidateModel;
  }
}

export interface IOrderEntryInvoiceValidateResponse {
  validateList: OrderEntryInvoiceValidateItem[];
}

export class OrderEntryInvoiceValidateResponse {
  private readonly validateList: OrderEntryInvoiceValidateItem[];

  constructor(data: any[]) {
    this.validateList =
      data
        .find(item => item.Key === 'Table0')
        ?.Value?.map((item: any) => new OrderEntryInvoiceValidateItem(item)) ||
      [];
  }

  public get ValidateList(): OrderEntryInvoiceValidateItem[] {
    return this.validateList;
  }
}
