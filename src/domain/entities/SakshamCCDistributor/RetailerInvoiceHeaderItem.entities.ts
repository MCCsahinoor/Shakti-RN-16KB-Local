export interface IRetailerInvoiceHeaderItem {
  ih_invoice_id: string;
  ih_invoice_display_id: string;
  inv_dt: string;
  ih_material_received_yn: string;
  ih_pdf_path: string;
  ih_mismatch_im: string;
  ih_mismatch_remarks: string;
  listOrderEntryInvoiceRetailerGetDetailsModel: any | null;
}

export class RetailerInvoiceHeaderItem {
  private readonly ih_invoice_id: string;
  private readonly ih_invoice_display_id: string;
  private readonly inv_dt: string;
  private readonly ih_material_received_yn: string;
  private readonly ih_pdf_path: string;
  private readonly ih_mismatch_im: string;
  private readonly ih_mismatch_remarks: string;
  private readonly listOrderEntryInvoiceRetailerGetDetailsModel: any | null;

  constructor(props: IRetailerInvoiceHeaderItem) {
    this.ih_invoice_id = props.ih_invoice_id || '';
    this.ih_invoice_display_id = props.ih_invoice_display_id || '';
    this.inv_dt = props.inv_dt || '';
    this.ih_material_received_yn = props.ih_material_received_yn || '';
    this.ih_pdf_path = props.ih_pdf_path || '';
    this.ih_mismatch_im = props.ih_mismatch_im || '';
    this.ih_mismatch_remarks = props.ih_mismatch_remarks || '';
    this.listOrderEntryInvoiceRetailerGetDetailsModel =
      props.listOrderEntryInvoiceRetailerGetDetailsModel || null;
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

  public get PdfPath(): string {
    return this.ih_pdf_path;
  }

  public get MismatchIM(): string {
    return this.ih_mismatch_im;
  }

  public get MismatchRemarks(): string {
    return this.ih_mismatch_remarks;
  }

  public get ListOrderEntryInvoiceRetailerGetDetailsModel(): any | null {
    return this.listOrderEntryInvoiceRetailerGetDetailsModel;
  }

  public get IsMaterialReceived(): boolean {
    return this.ih_material_received_yn === 'Y';
  }

  public get HasPdfPath(): boolean {
    return Boolean(this.ih_pdf_path && this.ih_pdf_path.trim().length > 0);
  }

  public get HasMismatch(): boolean {
    return Boolean(
      this.ih_mismatch_im && this.ih_mismatch_im.trim().length > 0,
    );
  }

  public get HasMismatchRemarks(): boolean {
    return Boolean(
      this.ih_mismatch_remarks && this.ih_mismatch_remarks.trim().length > 0,
    );
  }

  public get FormattedInvoiceDate(): string {
    if (!this.inv_dt) return '';
    try {
      const date = new Date(this.inv_dt);
      return date.toLocaleDateString();
    } catch {
      return this.inv_dt;
    }
  }
}
