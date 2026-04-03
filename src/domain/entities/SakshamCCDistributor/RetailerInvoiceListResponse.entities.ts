export interface IRetailerInvoiceItem {
  ih_invoice_id: string;
  ih_invoice_display_id: string;
  inv_dt: string;
  ih_material_received_yn: string;
  SEQ: number;
  ih_pdf_path: string;
  listOrderEntryInvoiceGetDtlsNewModel: any | null;
}

export class RetailerInvoiceItem {
  private readonly ih_invoice_id: string;
  private readonly ih_invoice_display_id: string;
  private readonly inv_dt: string;
  private readonly ih_material_received_yn: string;
  private readonly SEQ: number;
  private readonly ih_pdf_path: string;
  private readonly listOrderEntryInvoiceGetDtlsNewModel: any | null;

  constructor(props: IRetailerInvoiceItem) {
    this.ih_invoice_id = props.ih_invoice_id || '';
    this.ih_invoice_display_id = props.ih_invoice_display_id || '';
    this.inv_dt = props.inv_dt || '';
    this.ih_material_received_yn = props.ih_material_received_yn || '';
    this.SEQ = props.SEQ || 0;
    this.ih_pdf_path = props.ih_pdf_path || '';
    this.listOrderEntryInvoiceGetDtlsNewModel =
      props.listOrderEntryInvoiceGetDtlsNewModel || null;
  }

  public get InvoiceId(): string {
    return this.ih_invoice_id;
  }

  public get InvoiceDisplayId(): string {
    return this.ih_invoice_display_id;
  }

  public get InvoiceDate(): string {
    return this.inv_dt;
  }

  public get MaterialReceivedYN(): string {
    return this.ih_material_received_yn;
  }

  public get Sequence(): number {
    return this.SEQ;
  }

  public get PdfPath(): string {
    return this.ih_pdf_path;
  }

  public get ListOrderEntryInvoiceGetDtlsNewModel(): any | null {
    return this.listOrderEntryInvoiceGetDtlsNewModel;
  }
}

export interface IRetailerInvoiceListResponse {
  invoiceList: RetailerInvoiceItem[];
}

export class RetailerInvoiceListResponse {
  private readonly invoiceList: RetailerInvoiceItem[];

  constructor(data: any[]) {
    this.invoiceList =
      data
        .find(item => item.Key === 'Table0')
        ?.Value?.map((item: any) => new RetailerInvoiceItem(item)) || [];
  }

  public get InvoiceList(): RetailerInvoiceItem[] {
    return this.invoiceList;
  }
}
