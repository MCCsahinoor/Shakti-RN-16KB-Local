export interface IBillingInfoValidateItem {
  invoice_config_count: number;
  listOrderEntryValidateCountModel: any | null;
}

export class BillingInfoValidateItem {
  private readonly invoice_config_count: number;
  private readonly listOrderEntryValidateCountModel: any | null;

  constructor(props: IBillingInfoValidateItem) {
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

export interface IBillingInfoValidateResponse {
  validateData: BillingInfoValidateItem[];
}

export class BillingInfoValidateResponse {
  private readonly validateData: BillingInfoValidateItem[];

  constructor(data: any[]) {
    this.validateData =
      data
        .find(item => item.Key === 'Table0')
        ?.Value?.map((item: any) => new BillingInfoValidateItem(item)) || [];
  }

  public get ValidateData(): BillingInfoValidateItem[] {
    return this.validateData;
  }
}
