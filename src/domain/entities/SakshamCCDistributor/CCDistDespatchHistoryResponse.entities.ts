export interface ICCDistDespatchHistoryItem {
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
  ih_inv_type: string;
  billing_info_yn: string;
  ih_material_received_yn: string;
  ih_mismatch_remarks: string | null;
  ih_mismatch_im: string | null;
  CCOrderEntryDistInvoiceList: any;
}

export class CCDistDespatchHistoryItem {
  private readonly ih_order_hdr_id: number;
  private readonly ih_invoice_id: number;
  private readonly ih_invoice_display_id: string;
  private readonly ih_retailer_code: number;
  private readonly dlr_dealer_name: string;
  private readonly inv_date: string;
  private readonly ih_confirmed_yn: string;
  private readonly inv_dt: string | null;
  private readonly SEQ: number;
  private readonly ih_pdf_path: string;
  private readonly ih_inv_type: string;
  private readonly billing_info_yn: string;
  private readonly ih_material_received_yn: string;
  private readonly ih_mismatch_remarks: string | null;
  private readonly ih_mismatch_im: string | null;
  private readonly CCOrderEntryDistInvoiceList: any;

  constructor(props: ICCDistDespatchHistoryItem) {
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
    this.ih_inv_type = props.ih_inv_type ?? '';
    this.billing_info_yn = props.billing_info_yn ?? '';
    this.ih_material_received_yn = props.ih_material_received_yn ?? '';
    this.ih_mismatch_remarks = props.ih_mismatch_remarks ?? null;
    this.ih_mismatch_im = props.ih_mismatch_im ?? null;
    this.CCOrderEntryDistInvoiceList =
      props.CCOrderEntryDistInvoiceList ?? null;
  }

  public get IhOrderHdrId(): number {
    return this.ih_order_hdr_id;
  }
  public get IhInvoiceId(): number {
    return this.ih_invoice_id;
  }
  public get IhInvoiceDisplayId(): string {
    return this.ih_invoice_display_id;
  }
  public get IhRetailerCode(): number {
    return this.ih_retailer_code;
  }
  public get DlrDealerName(): string {
    return this.dlr_dealer_name;
  }
  public get InvDate(): string {
    return this.inv_date;
  }
  public get IhConfirmedYN(): string {
    return this.ih_confirmed_yn;
  }
  public get InvDt(): string | null {
    return this.inv_dt;
  }
  public get Sequence(): number {
    return this.SEQ;
  }
  public get IhPdfPath(): string {
    return this.ih_pdf_path;
  }
  public get IhInvType(): string {
    return this.ih_inv_type;
  }
  public get BillingInfoYN(): string {
    return this.billing_info_yn;
  }
  public get IhMaterialReceivedYN(): string {
    return this.ih_material_received_yn;
  }
  public get IhMismatchRemarks(): string | null {
    return this.ih_mismatch_remarks;
  }
  public get IhMismatchIm(): string | null {
    return this.ih_mismatch_im;
  }
  public get OrderEntryDistInvoiceList(): any {
    return this.CCOrderEntryDistInvoiceList;
  }
}

export interface ICCDistDespatchHistoryResponse {
  despatchHistoryList: CCDistDespatchHistoryItem[];
}

export class CCDistDespatchHistoryResponse {
  private readonly despatchHistoryList: CCDistDespatchHistoryItem[];

  constructor(data: any[]) {
    this.despatchHistoryList =
      data
        .find(item => item.Key === 'Table0')
        ?.Value?.map(
          (item: ICCDistDespatchHistoryItem) =>
            new CCDistDespatchHistoryItem(item),
        ) || [];
  }

  public get DespatchHistoryList(): CCDistDespatchHistoryItem[] {
    return this.despatchHistoryList;
  }
}
