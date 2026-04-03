export interface ISiteMaterialReqApprovalItem {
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

export class SiteMaterialReqApprovalItem {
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

  constructor(item: ISiteMaterialReqApprovalItem) {
    this.sm_id = item.sm_id;
    this.site_name = item.site_name;
    this.site_address = item.site_address;
    this.site_location = item.site_location;
    this.customer_name = item.customer_name;
    this.customer_phone = item.customer_phone;
    this.depot_code = item.depot_code;
    this.dealer_code = item.dealer_code;
    this.lead_infl_yn = item.lead_infl_yn;
    this.painter_name = item.painter_name;
    this.painter_mobile = item.painter_mobile;
    this.site_status = item.site_status;
    this.depot_name = item.depot_name;
    this.dealer_name = item.dealer_name;
    this.dlr_aprv_status = item.dlr_aprv_status;
    this.sm_dlr_aprv_date = item.sm_dlr_aprv_date;
    this.sm_dlr_aprv_remarks = item.sm_dlr_aprv_remarks;
    this.won_date = item.won_date;
    this.completed_date = item.completed_date;
    this.completed_value = item.completed_value;
    this.aprv_remarks = item.aprv_remarks;
    this.billing_thru = item.billing_thru;
  }

  public get SmId(): number {
    return this.sm_id;
  }
  public get SiteName(): string {
    return this.site_name;
  }
  public get SiteAddress(): string {
    return this.site_address;
  }
  public get SiteLocation(): string {
    return this.site_location;
  }
  public get CustomerName(): string {
    return this.customer_name;
  }
  public get CustomerPhone(): string {
    return this.customer_phone;
  }
  public get DepotCode(): string {
    return this.depot_code;
  }
  public get DealerCode(): string {
    return this.dealer_code;
  }
  public get LeadInfluencerYN(): string {
    return this.lead_infl_yn;
  }
  public get PainterName(): string {
    return this.painter_name;
  }
  public get PainterMobile(): string {
    return this.painter_mobile;
  }
  public get SiteStatus(): string {
    return this.site_status;
  }
  public get DepotName(): string {
    return this.depot_name;
  }
  public get DealerName(): string {
    return this.dealer_name;
  }
  public get DealerApprovalStatus(): string {
    return this.dlr_aprv_status;
  }
  public get DealerApprovalDate(): string {
    return this.sm_dlr_aprv_date;
  }
  public get DealerApprovalRemarks(): string {
    return this.sm_dlr_aprv_remarks;
  }
  public get WonDate(): string {
    return this.won_date;
  }
  public get CompletedDate(): string {
    return this.completed_date;
  }
  public get CompletedValue(): number {
    return this.completed_value;
  }
  public get ApprovalRemarks(): string {
    return this.aprv_remarks;
  }
  public get BillingThru(): string | null {
    return this.billing_thru;
  }
}

export class SiteMaterialReqApprovalGetListResponse {
  private readonly siteMaterialReqApprovalList: SiteMaterialReqApprovalItem[];

  constructor(data: any[]) {
    this.siteMaterialReqApprovalList =
      data
        .find(item => item.Key === 'Tabel0')
        ?.Value?.map((item: any) => new SiteMaterialReqApprovalItem(item)) ||
      [];
  }

  public get SiteMaterialReqApprovalList(): SiteMaterialReqApprovalItem[] {
    return this.siteMaterialReqApprovalList;
  }
}
