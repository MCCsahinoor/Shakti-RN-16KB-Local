export interface IOrderEntryDiscountValidateItem {
  invoice_config_count: number;
  listOrderEntryValidateCountModel: any | null;
}

export class OrderEntryDiscountValidateItem {
  private readonly invoice_config_count: number;
  private readonly listOrderEntryValidateCountModel: any | null;

  constructor(props: IOrderEntryDiscountValidateItem) {
    this.invoice_config_count = props.invoice_config_count || 0;
    this.listOrderEntryValidateCountModel =
      props.listOrderEntryValidateCountModel || null;
  }

  public get InvoiceConfigCount(): number {
    return this.invoice_config_count;
  }

  public get ListOrderEntryValidateCountModel(): any | null {
    return this.listOrderEntryValidateCountModel;
  }
}

export interface IOrderEntryDiscountValidateResponse {
  validateData: OrderEntryDiscountValidateItem[];
}

export class OrderEntryDiscountValidateResponse {
  private readonly validateData: OrderEntryDiscountValidateItem[];

  constructor(data: any[]) {
    this.validateData =
      data
        .find(item => item.Key === 'Table0')
        ?.Value?.map((item: any) => new OrderEntryDiscountValidateItem(item)) ||
      [];
  }

  public get ValidateData(): OrderEntryDiscountValidateItem[] {
    return this.validateData;
  }
}
