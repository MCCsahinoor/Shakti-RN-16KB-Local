export interface IOrderEntryDashboard3RetailerList {
  INV_VAL: number;
  TOT_INV: number;
  dlr_dealer_name: string;
  ih_dist_code: string;
  ih_inv_type: string;
  ih_invoice_display_id: string;
  ih_invoice_id: string;
  ih_retailer_code: string;
  inv_date: string;
  listOrderEntryDashboard3Model: any | null;
}

export class OrderEntryDashboard3RetailerList {
  private readonly INV_VAL: number;
  private readonly TOT_INV: number;
  private readonly dlr_dealer_name: string;
  private readonly ih_dist_code: string;
  private readonly ih_inv_type: string;
  private readonly ih_invoice_display_id: string;
  private readonly ih_invoice_id: string;
  private readonly ih_retailer_code: string;
  private readonly inv_date: string;
  private readonly listOrderEntryDashboard3Model: any | null;

  constructor(props: IOrderEntryDashboard3RetailerList) {
    this.INV_VAL = props.INV_VAL || 0;
    this.TOT_INV = props.TOT_INV || 0;
    this.dlr_dealer_name = props.dlr_dealer_name || '';
    this.ih_dist_code = props.ih_dist_code || '';
    this.ih_inv_type = props.ih_inv_type || '';
    this.ih_invoice_display_id = props.ih_invoice_display_id || '';
    this.ih_invoice_id = props.ih_invoice_id || '';
    this.ih_retailer_code = props.ih_retailer_code || '';
    this.inv_date = props.inv_date || '';
    this.listOrderEntryDashboard3Model =
      props.listOrderEntryDashboard3Model || null;
  }

  public get InvVal(): number {
    return this.INV_VAL;
  }

  public get TotInv(): number {
    return this.TOT_INV;
  }

  public get DlrDealerName(): string {
    return this.dlr_dealer_name;
  }

  public get IhDistCode(): string {
    return this.ih_dist_code;
  }

  public get IhInvType(): string {
    return this.ih_inv_type;
  }

  public get IhInvoiceDisplayId(): string {
    return this.ih_invoice_display_id;
  }

  public get IhInvoiceId(): string {
    return this.ih_invoice_id;
  }

  public get IhRetailerCode(): string {
    return this.ih_retailer_code;
  }

  public get InvDate(): string {
    return this.inv_date;
  }

  public get ListOrderEntryDashboard3Model(): any | null {
    return this.listOrderEntryDashboard3Model;
  }
}
