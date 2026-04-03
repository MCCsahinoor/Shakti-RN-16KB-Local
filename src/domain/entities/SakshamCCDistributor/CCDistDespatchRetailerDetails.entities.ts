export interface ICCDistDespatchRetailerDetailsItem {
  ih_order_hdr_id: number;
  ih_invoice_id: number;
  ih_invoice_display_id: string;
  ih_retailer_code: number;
  dlr_dealer_name: string;
  inv_date: string;
  ih_confirmed_yn: string;
  inv_dt: string | null;
  SEQ: number;
  ih_pdf_path: string;
  ih_inv_type: string | null;
  billing_info_yn: string | null;
  ih_material_received_yn: string | null;
  ih_mismatch_remarks: string | null;
  ih_mismatch_im: string | null;
  CCOrderEntryDistInvoiceList: any | null;
}

export class CCDistDespatchRetailerDetailsItem
  implements ICCDistDespatchRetailerDetailsItem
{
  public readonly ih_order_hdr_id: number;
  public readonly ih_invoice_id: number;
  public readonly ih_invoice_display_id: string;
  public readonly ih_retailer_code: number;
  public readonly dlr_dealer_name: string;
  public readonly inv_date: string;
  public readonly ih_confirmed_yn: string;
  public readonly inv_dt: string | null;
  public readonly SEQ: number;
  public readonly ih_pdf_path: string;
  public readonly ih_inv_type: string | null;
  public readonly billing_info_yn: string | null;
  public readonly ih_material_received_yn: string | null;
  public readonly ih_mismatch_remarks: string | null;
  public readonly ih_mismatch_im: string | null;
  public readonly CCOrderEntryDistInvoiceList: any | null;

  constructor(props: ICCDistDespatchRetailerDetailsItem) {
    this.ih_order_hdr_id = props.ih_order_hdr_id ?? 0;
    this.ih_invoice_id = props.ih_invoice_id ?? 0;
    this.ih_invoice_display_id = props.ih_invoice_display_id ?? '';
    this.ih_retailer_code = props.ih_retailer_code ?? 0;
    this.dlr_dealer_name = props.dlr_dealer_name ?? '';
    this.inv_date = props.inv_date ?? '';
    this.ih_confirmed_yn = props.ih_confirmed_yn ?? '';
    this.inv_dt = props.inv_dt ?? null;
    this.SEQ = props.SEQ ?? 0;
    this.ih_pdf_path = props.ih_pdf_path ?? '';
    this.ih_inv_type = props.ih_inv_type ?? null;
    this.billing_info_yn = props.billing_info_yn ?? null;
    this.ih_material_received_yn = props.ih_material_received_yn ?? null;
    this.ih_mismatch_remarks = props.ih_mismatch_remarks ?? null;
    this.ih_mismatch_im = props.ih_mismatch_im ?? null;
    this.CCOrderEntryDistInvoiceList =
      props.CCOrderEntryDistInvoiceList ?? null;
  }

  get IhOrderHdrId(): number {
    return this.ih_order_hdr_id;
  }
  get IhInvoiceId(): number {
    return this.ih_invoice_id;
  }
  get IhInvoiceDisplayId(): string {
    return this.ih_invoice_display_id;
  }
  get IhRetailerCode(): number {
    return this.ih_retailer_code;
  }
  get DlrDealerName(): string {
    return this.dlr_dealer_name;
  }
  get InvDate(): string {
    return this.inv_date;
  }
  get IhConfirmedYn(): string {
    return this.ih_confirmed_yn;
  }
  get InvDt(): string | null {
    return this.inv_dt;
  }
  get Seq(): number {
    return this.SEQ;
  }
  get IhPdfPath(): string {
    return this.ih_pdf_path;
  }
  get IhInvType(): string | null {
    return this.ih_inv_type;
  }
  get BillingInfoYn(): string | null {
    return this.billing_info_yn;
  }
  get IhMaterialReceivedYn(): string | null {
    return this.ih_material_received_yn;
  }
  get IhMismatchRemarks(): string | null {
    return this.ih_mismatch_remarks;
  }
  get IhMismatchIm(): string | null {
    return this.ih_mismatch_im;
  }
  get OrderEntryDistInvoiceList(): any | null {
    return this.CCOrderEntryDistInvoiceList;
  }
}
