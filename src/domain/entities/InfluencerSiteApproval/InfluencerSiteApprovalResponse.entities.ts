export interface IInfluencerSiteApprovalItem {
  sm_id: number;
  site_name: string;
  site_address: string;
  site_location: string;
  customer_name: string;
  customer_phone: string;
  depot_code: string;
  dealer_code: string;
  lead_infl_yn: string;
  painter_name: string;
  painter_mobile: string;
  site_status: string;
  depot_name: string;
  dealer_name: string;
  dlr_aprv_status: string;
  sm_dlr_aprv_date: string;
  sm_dlr_aprv_remarks: string;
  won_date: string;
  completed_date: string;
  completed_value: number;
  aprv_remarks: string;
  billing_thru: string | null;
}

export class InfluencerSiteApprovalItem {
  private readonly sm_id: number;
  private readonly site_name: string;
  private readonly site_address: string;
  private readonly site_location: string;
  private readonly customer_name: string;
  private readonly customer_phone: string;
  private readonly depot_code: string;
  private readonly dealer_code: string;
  private readonly lead_infl_yn: string;
  private readonly painter_name: string;
  private readonly painter_mobile: string;
  private readonly site_status: string;
  private readonly depot_name: string;
  private readonly dealer_name: string;
  private readonly dlr_aprv_status: string;
  private readonly sm_dlr_aprv_date: string;
  private readonly sm_dlr_aprv_remarks: string;
  private readonly won_date: string;
  private readonly completed_date: string;
  private readonly completed_value: number;
  private readonly aprv_remarks: string;
  private readonly billing_thru: string | null;

  constructor(props: IInfluencerSiteApprovalItem) {
    this.sm_id = props.sm_id || 0;
    this.site_name = props.site_name || '';
    this.site_address = props.site_address || '';
    this.site_location = props.site_location || '';
    this.customer_name = props.customer_name || '';
    this.customer_phone = props.customer_phone || '';
    this.depot_code = props.depot_code || '';
    this.dealer_code = props.dealer_code || '';
    this.lead_infl_yn = props.lead_infl_yn || '';
    this.painter_name = props.painter_name || '';
    this.painter_mobile = props.painter_mobile || '';
    this.site_status = props.site_status || '';
    this.depot_name = props.depot_name || '';
    this.dealer_name = props.dealer_name || '';
    this.dlr_aprv_status = props.dlr_aprv_status || '';
    this.sm_dlr_aprv_date = props.sm_dlr_aprv_date || '';
    this.sm_dlr_aprv_remarks = props.sm_dlr_aprv_remarks || '';
    this.won_date = props.won_date || '';
    this.completed_date = props.completed_date || '';
    this.completed_value = props.completed_value || 0;
    this.aprv_remarks = props.aprv_remarks || '';
    this.billing_thru = props.billing_thru || null;
  }

  public get SmId(): number { return this.sm_id; }
  public get SiteName(): string { return this.site_name; }
  public get SiteAddress(): string { return this.site_address; }
  public get SiteLocation(): string { return this.site_location; }
  public get CustomerName(): string { return this.customer_name; }
  public get CustomerPhone(): string { return this.customer_phone; }
  public get DepotCode(): string { return this.depot_code; }
  public get DealerCode(): string { return this.dealer_code; }
  public get LeadInflYn(): string { return this.lead_infl_yn; }
  public get PainterName(): string { return this.painter_name; }
  public get PainterMobile(): string { return this.painter_mobile; }
  public get SiteStatus(): string { return this.site_status; }
  public get DepotName(): string { return this.depot_name; }
  public get DealerName(): string { return this.dealer_name; }
  public get DlrAprvStatus(): string { return this.dlr_aprv_status; }
  public get SmDlrAprvDate(): string { return this.sm_dlr_aprv_date; }
  public get SmDlrAprvRemarks(): string { return this.sm_dlr_aprv_remarks; }
  public get WonDate(): string { return this.won_date; }
  public get CompletedDate(): string { return this.completed_date; }
  public get CompletedValue(): number { return this.completed_value; }
  public get AprvRemarks(): string { return this.aprv_remarks; }
  public get BillingThru(): string | null { return this.billing_thru; }
}

export interface IInfluencerSiteApprovalResponse {
  influencerSiteApprovalList: InfluencerSiteApprovalItem[];
}

export class InfluencerSiteApprovalResponse {
  private readonly influencerSiteApprovalList: InfluencerSiteApprovalItem[];

  constructor(data: any[]) {
    this.influencerSiteApprovalList =
      data
        .find(item => item.Key === 'Tabel0')
        ?.Value?.map((item: any) => new InfluencerSiteApprovalItem(item)) || [];
  }

  public get InfluencerSiteApprovalList(): InfluencerSiteApprovalItem[] {
    return this.influencerSiteApprovalList;
  }
}
