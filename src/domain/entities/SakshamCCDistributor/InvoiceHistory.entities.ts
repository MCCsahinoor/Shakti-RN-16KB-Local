export interface IInvoiceHistoryItem {
  ih_invoice_id: string;
  ih_invoice_display_id: string;
  ih_retailer_code: string;
  dlr_dealer_name: string;
  inv_date: string;
  ih_confirmed_yn: string;
  SEQ: number;
  ih_pdf_path: string;
  ih_inv_type: string;
  billing_info_yn: string;
  ih_material_received_yn: string;
  listOrderEntryInvoiceHistoryListModel: any | null;
}

export class InvoiceHistoryItem {
  private readonly ih_invoice_id: string;
  private readonly ih_invoice_display_id: string;
  private readonly ih_retailer_code: string;
  private readonly dlr_dealer_name: string;
  private readonly inv_date: string;
  private readonly ih_confirmed_yn: string;
  private readonly SEQ: number;
  private readonly ih_pdf_path: string;
  private readonly ih_inv_type: string;
  private readonly billing_info_yn: string;
  private readonly ih_material_received_yn: string;
  private readonly listOrderEntryInvoiceHistoryListModel: any | null;

  constructor(props: IInvoiceHistoryItem) {
    this.ih_invoice_id = props.ih_invoice_id || '';
    this.ih_invoice_display_id = props.ih_invoice_display_id || '';
    this.ih_retailer_code = props.ih_retailer_code || '';
    this.dlr_dealer_name = props.dlr_dealer_name || '';
    this.inv_date = props.inv_date || '';
    this.ih_confirmed_yn = props.ih_confirmed_yn || '';
    this.SEQ = props.SEQ || 0;
    this.ih_pdf_path = props.ih_pdf_path || '';
    this.ih_inv_type = props.ih_inv_type || '';
    this.billing_info_yn = props.billing_info_yn || '';
    this.ih_material_received_yn = props.ih_material_received_yn || '';
    this.listOrderEntryInvoiceHistoryListModel =
      props.listOrderEntryInvoiceHistoryListModel ?? null;
  }

  public get InvoiceId(): string {
    return this.ih_invoice_id;
  }

  public get InvoiceDisplayId(): string {
    return this.ih_invoice_display_id;
  }

  public get RetailerCode(): string {
    return this.ih_retailer_code;
  }

  public get DealerName(): string {
    return this.dlr_dealer_name;
  }

  public get InvoiceDate(): string {
    return this.inv_date;
  }

  public get ConfirmedYN(): string {
    return this.ih_confirmed_yn;
  }

  public get Sequence(): number {
    return this.SEQ;
  }

  public get PdfPath(): string {
    return this.ih_pdf_path;
  }

  public get InvoiceType(): string {
    return this.ih_inv_type;
  }

  public get BillingInfoYN(): string {
    return this.billing_info_yn;
  }

  public get MaterialReceivedYN(): string {
    return this.ih_material_received_yn;
  }

  public get ListOrderEntryInvoiceHistoryListModel(): any | null {
    return this.listOrderEntryInvoiceHistoryListModel;
  }
}

export interface IInvoiceHistoryResponse {
  invoiceHistory: InvoiceHistoryItem[];
}

export class InvoiceHistoryResponse {
  private readonly invoiceHistory: InvoiceHistoryItem[];

  constructor(data: any[]) {
    this.invoiceHistory =
      data
        .find(item => item.Key === 'Table0')
        ?.Value?.map(
          (item: IInvoiceHistoryItem) => new InvoiceHistoryItem(item),
        ) || [];
  }

  public get InvoiceHistory(): InvoiceHistoryItem[] {
    return this.invoiceHistory;
  }
}
