export interface IInvoiceListItem {
  ih_order_hdr_id: string;
  ih_invoice_id: string;
  ih_invoice_display_id: string;
  ih_retailer_code: string;
  dlr_dealer_name: string;
  inv_date: string;
  ih_confirmed_yn: string;
  SEQ: number;
  ih_pdf_path: string;
  listOrderEntryInvoiceGetDtlssModel: any | null;
}

export class InvoiceListItem {
  private readonly ih_order_hdr_id: string;
  private readonly ih_invoice_id: string;
  private readonly ih_invoice_display_id: string;
  private readonly ih_retailer_code: string;
  private readonly dlr_dealer_name: string;
  private readonly inv_date: string;
  private readonly ih_confirmed_yn: string;
  private readonly SEQ: number;
  private readonly ih_pdf_path: string;
  private readonly listOrderEntryInvoiceGetDtlssModel: any | null;

  constructor(props: IInvoiceListItem) {
    this.ih_order_hdr_id = props.ih_order_hdr_id || '';
    this.ih_invoice_id = props.ih_invoice_id || '';
    this.ih_invoice_display_id = props.ih_invoice_display_id || '';
    this.ih_retailer_code = props.ih_retailer_code || '';
    this.dlr_dealer_name = props.dlr_dealer_name || '';
    this.inv_date = props.inv_date || '';
    this.ih_confirmed_yn = props.ih_confirmed_yn || '';
    this.SEQ = props.SEQ || 0;
    this.ih_pdf_path = props.ih_pdf_path || '';
    this.listOrderEntryInvoiceGetDtlssModel =
      props.listOrderEntryInvoiceGetDtlssModel || null;
  }

  public get OrderHdrId(): string {
    return this.ih_order_hdr_id;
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
  public get ListOrderEntryInvoiceGetDtlssModel(): any | null {
    return this.listOrderEntryInvoiceGetDtlssModel;
  }
}

export interface IInvoiceListResponse {
  invoiceList: InvoiceListItem[];
}

export class InvoiceListResponse {
  private readonly invoiceList: InvoiceListItem[];

  constructor(data: any[]) {
    this.invoiceList =
      data
        .find(item => item.Key === 'Table0')
        ?.Value?.map((item: any) => new InvoiceListItem(item)) || [];
  }

  public get InvoiceList(): InvoiceListItem[] {
    return this.invoiceList;
  }
}
