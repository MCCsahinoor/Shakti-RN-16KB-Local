export interface ICCDistOrderEntryDetailHeader {
  oh_id: number;
  oh_display_id: string;
  sd_id: string;
  sd_name: string;
  oh_status: string;
  oh_status_desc: string;
  oh_dist_update_on: string | null;
  oh_billing_type: string;
  oh_confirmed_on: string | null;
  sku_desc: string | null;
  sku_code: string | null;
  sku_nop: number;
  sku_dnp: number | null;
  sku_disc_percentage: number | null;
  order_nop_step: number;
  sku_gst_rate: number | null;
  tot_item: number;
  ord_val: number | null;
  order_val: number | null;
  listorder_entry_wssd_hdr: any | null;
}

export class CCDistOrderEntryDetailHeader {
  private readonly oh_id: number;
  private readonly oh_display_id: string;
  private readonly sd_id: string;
  private readonly sd_name: string;
  private readonly oh_status: string;
  private readonly oh_status_desc: string;
  private readonly oh_dist_update_on: string | null;
  private readonly oh_billing_type: string;
  private readonly oh_confirmed_on: string | null;
  private readonly sku_desc: string | null;
  private readonly sku_code: string | null;
  private readonly sku_nop: number;
  private readonly sku_dnp: number | null;
  private readonly sku_disc_percentage: number | null;
  private readonly order_nop_step: number;
  private readonly sku_gst_rate: number | null;
  private readonly tot_item: number;
  private readonly ord_val: number | null;
  private readonly order_val: number | null;
  private readonly listorder_entry_wssd_hdr: any | null;

  constructor(props: ICCDistOrderEntryDetailHeader) {
    this.oh_id = props.oh_id;
    this.oh_display_id = props.oh_display_id;
    this.sd_id = props.sd_id;
    this.sd_name = props.sd_name;
    this.oh_status = props.oh_status;
    this.oh_status_desc = props.oh_status_desc;
    this.oh_dist_update_on = props.oh_dist_update_on;
    this.oh_billing_type = props.oh_billing_type;
    this.oh_confirmed_on = props.oh_confirmed_on;
    this.sku_desc = props.sku_desc;
    this.sku_code = props.sku_code;
    this.sku_nop = props.sku_nop;
    this.sku_dnp = props.sku_dnp;
    this.sku_disc_percentage = props.sku_disc_percentage;
    this.order_nop_step = props.order_nop_step;
    this.sku_gst_rate = props.sku_gst_rate;
    this.tot_item = props.tot_item;
    this.ord_val = props.ord_val;
    this.order_val = props.order_val;
    this.listorder_entry_wssd_hdr = props.listorder_entry_wssd_hdr;
  }

  public get OhId(): number {
    return this.oh_id;
  }

  public get OhDisplayId(): string {
    return this.oh_display_id;
  }

  public get SdId(): string {
    return this.sd_id;
  }

  public get SdName(): string {
    return this.sd_name;
  }

  public get OhStatus(): string {
    return this.oh_status;
  }

  public get OhStatusDesc(): string {
    return this.oh_status_desc;
  }

  public get OhDistUpdateOn(): string | null {
    return this.oh_dist_update_on;
  }

  public get OhBillingType(): string {
    return this.oh_billing_type;
  }

  public get OhConfirmedOn(): string | null {
    return this.oh_confirmed_on;
  }

  public get SkuDesc(): string | null {
    return this.sku_desc;
  }

  public get SkuCode(): string | null {
    return this.sku_code;
  }

  public get SkuNop(): number {
    return this.sku_nop;
  }

  public get SkuDnp(): number | null {
    return this.sku_dnp;
  }

  public get SkuDiscPercentage(): number | null {
    return this.sku_disc_percentage;
  }

  public get OrderNopStep(): number {
    return this.order_nop_step;
  }

  public get SkuGstRate(): number | null {
    return this.sku_gst_rate;
  }

  public get TotItem(): number {
    return this.tot_item;
  }

  public get OrdVal(): number | null {
    return this.ord_val;
  }

  public get OrderVal(): number | null {
    return this.order_val;
  }

  public get ListorderEntryWssdHdr(): any | null {
    return this.listorder_entry_wssd_hdr;
  }
}
