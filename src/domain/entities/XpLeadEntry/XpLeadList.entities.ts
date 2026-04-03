export interface IXpLeadListItem {
  who_will: string;
  lap_expert_cntr_yn: string; // 'Y' | 'N'
  gbsf_lead_cntr_yn: string; // 'Y' | 'N'
  ld_depot_code: string;
  lead_id: string;
  contact_name: string;
  contact_addr: string;
  contact_no: string;
  status_code: string;
  status_value: string;
  lead_date: string; // e.g. '25-11-2024 21:12:58'
  lead_status: string;
  kit: string;
  dealer_name: string;
  dealer_code: string;
  quotation_add_permission_yn: string; // 'Y' | 'N'
  ld_lead_guid: string;
  JCC: string; // e.g. 'Share JCC Link'
  la_id: number;
  la_date: string; // e.g. '28-11-2024 12:00:00'
  reopened: string;
  reopen_date: string;
  ld_painter_mobile: string;
  is_visit_running: string; // 'True' | 'False'
  type: string;
  category: string;
  warranty_applicable_yn: string; // 'Y' | 'N'
  warranty_text: string; // may contain HTML
  ld_warranty_status: string;
  ld_warranty_comment: string;
  ld_warranty_start_date: string;
  ld_warranty_end_date: string;
  full_payment_received_yn: string; // 'Y' | 'N'
  warranty_url: string;
  ld_painter_name: string;
  quot_status: string;
  quote_amt: string;
  order_amt: string;
}

export interface IXpLeadListResult {
  Ds: IXpLeadListItem[];
  Msg?: string;
  ValidUserYN?: string;
  NoOfRecord?: number;
}

export class XpLeadListItem {
  private readonly who_will: string;
  private readonly lap_expert_cntr_yn: string;
  private readonly gbsf_lead_cntr_yn: string;
  private readonly ld_depot_code: string;
  private readonly lead_id: string;
  private readonly contact_name: string;
  private readonly contact_addr: string;
  private readonly contact_no: string;
  private readonly status_code: string;
  private readonly status_value: string;
  private readonly lead_date: string;
  private readonly lead_status: string;
  private readonly kit: string;
  private readonly dealer_name: string;
  private readonly dealer_code: string;
  private readonly quotation_add_permission_yn: string;
  private readonly ld_lead_guid: string;
  private readonly JCC: string;
  private readonly la_id: number;
  private readonly la_date: string;
  private readonly reopened: string;
  private readonly reopen_date: string;
  private readonly ld_painter_mobile: string;
  private readonly is_visit_running: string;
  private readonly type: string;
  private readonly category: string;
  private readonly warranty_applicable_yn: string;
  private readonly warranty_text: string;
  private readonly ld_warranty_status: string;
  private readonly ld_warranty_comment: string;
  private readonly ld_warranty_start_date: string;
  private readonly ld_warranty_end_date: string;
  private readonly full_payment_received_yn: string;
  private readonly warranty_url: string;
  private readonly ld_painter_name: string;
  private readonly quot_status: string;
  private readonly quote_amt: string;
  private readonly order_amt: string;
  private readonly lead_source_name: string;

  constructor(data: any) {
    this.who_will = String(data?.who_will ?? '');
    this.lap_expert_cntr_yn = String(data?.lap_expert_cntr_yn ?? '');
    this.gbsf_lead_cntr_yn = String(data?.gbsf_lead_cntr_yn ?? '');
    this.ld_depot_code = String(data?.ld_depot_code ?? '');
    this.lead_id = String(data?.lead_id ?? '');
    this.contact_name = String(data?.contact_name ?? '');
    this.contact_addr = String(data?.contact_addr ?? '');
    this.contact_no = String(data?.contact_no ?? '');
    this.status_code = String(data?.status_code ?? '');
    this.status_value = String(data?.status_value ?? '');
    this.lead_date = String(data?.lead_date ?? '');
    this.lead_status = String(data?.lead_status ?? '');
    this.kit = String(data?.kit ?? '');
    this.dealer_name = String(data?.dealer_name ?? '');
    this.dealer_code = String(data?.dealer_code ?? '');
    this.quotation_add_permission_yn = String(
      data?.quotation_add_permission_yn ?? '',
    );
    this.ld_lead_guid = String(data?.ld_lead_guid ?? '');
    this.JCC = String(data?.JCC ?? '');
    this.la_id = Number(data?.la_id ?? 0);
    this.la_date = String(data?.la_date ?? '');
    this.reopened = String(data?.reopened ?? '');
    this.reopen_date = String(data?.reopen_date ?? '');
    this.ld_painter_mobile = String(data?.ld_painter_mobile ?? '');
    this.is_visit_running = String(data?.is_visit_running ?? '');
    this.type = String(data?.type ?? '');
    this.category = String(data?.category ?? '');
    this.warranty_applicable_yn = String(data?.warranty_applicable_yn ?? '');
    this.warranty_text = String(data?.warranty_text ?? '');
    this.ld_warranty_status = String(data?.ld_warranty_status ?? '');
    this.ld_warranty_comment = String(data?.ld_warranty_comment ?? '');
    this.ld_warranty_start_date = String(data?.ld_warranty_start_date ?? '');
    this.ld_warranty_end_date = String(data?.ld_warranty_end_date ?? '');
    this.full_payment_received_yn = String(
      data?.full_payment_received_yn ?? '',
    );
    this.warranty_url = String(data?.warranty_url ?? '');
    this.ld_painter_name = String(data?.ld_painter_name ?? '');
    this.quot_status = String(data?.quot_status ?? '');
    this.quote_amt = String(data?.quote_amt ?? '');
    this.order_amt = String(data?.order_amt ?? '');
    this.lead_source_name = String(data?.lead_source_name ?? '');
  }

  public get WhoWill(): string {
    return this.who_will;
  }
  public get LapExpertCenterYN(): string {
    return this.lap_expert_cntr_yn;
  }
  public get GbsfLeadCenterYN(): string {
    return this.gbsf_lead_cntr_yn;
  }
  public get DepotCode(): string {
    return this.ld_depot_code;
  }
  public get LeadId(): string {
    return this.lead_id;
  }
  public get ContactName(): string {
    return this.contact_name;
  }
  public get ContactAddress(): string {
    return this.contact_addr;
  }
  public get ContactNo(): string {
    return this.contact_no;
  }
  public get StatusCode(): string {
    return this.status_code;
  }
  public get StatusValue(): string {
    return this.status_value;
  }
  public get LeadDate(): string {
    return this.lead_date;
  }
  public get LeadStatus(): string {
    return this.lead_status;
  }
  public get Kit(): string {
    return this.kit;
  }
  public get DealerName(): string {
    return this.dealer_name;
  }
  public get DealerCode(): string {
    return this.dealer_code;
  }
  public get QuotationAddPermissionYN(): string {
    return this.quotation_add_permission_yn;
  }
  public get LeadGuid(): string {
    return this.ld_lead_guid;
  }
  public get Jcc(): string {
    return this.JCC;
  }
  public get AppointmentId(): number {
    return this.la_id;
  }
  public get AppointmentDate(): string {
    return this.la_date;
  }
  public get Reopened(): string {
    return this.reopened;
  }
  public get ReopenDate(): string {
    return this.reopen_date;
  }
  public get PainterMobile(): string {
    return this.ld_painter_mobile;
  }
  public get IsVisitRunning(): string {
    return this.is_visit_running;
  }
  public get Type(): string {
    return this.type;
  }
  public get Category(): string {
    return this.category;
  }
  public get WarrantyApplicableYN(): string {
    return this.warranty_applicable_yn;
  }
  public get WarrantyText(): string {
    return this.warranty_text;
  }
  public get WarrantyStatus(): string {
    return this.ld_warranty_status;
  }
  public get WarrantyComment(): string {
    return this.ld_warranty_comment;
  }
  public get WarrantyStartDate(): string {
    return this.ld_warranty_start_date;
  }
  public get WarrantyEndDate(): string {
    return this.ld_warranty_end_date;
  }
  public get FullPaymentReceivedYN(): string {
    return this.full_payment_received_yn;
  }
  public get WarrantyUrl(): string {
    return this.warranty_url;
  }
  public get PainterName(): string {
    return this.ld_painter_name;
  }
  public get QuotationStatus(): string {
    return this.quot_status;
  }
  public get QuoteAmount(): string {
    return this.quote_amt;
  }
  public get OrderAmount(): string {
    return this.order_amt;
  }
  public get LeadSourceName(): string {
    return this.lead_source_name;
  }
}

export class XpLeadListResponse {
  private readonly items: XpLeadListItem[];
  private readonly msg: string;
  private readonly validUserYN: string;
  private readonly recordCount: number;

  constructor(data: any) {
    // Accept both shapes:
    // 1) { Ds: [...], Msg, ValidUserYN, NoOfRecord }
    // 2) [{ Key: 'Ds', Value: [...] }, { Key: 'Msg', Value: '...' }, ...]
    if (Array.isArray(data)) {
      const dsFromArray =
        data.find((item: any) => item?.Key === 'Ds')?.Value || [];
      const msgFromArray =
        data.find((item: any) => item?.Key === 'Msg')?.Value || '';
      const validUser =
        data.find((item: any) => item?.Key === 'ValidUserYN')?.Value || '';
      const noOfRecord =
        data.find((item: any) => item?.Key === 'NoOfRecord')?.Value || 0;
      this.items = (dsFromArray || []).map(
        (row: any) => new XpLeadListItem({...row}),
      );
      this.msg = String(msgFromArray || '');
      this.validUserYN = String(validUser || '');
      this.recordCount = Number(noOfRecord || 0);
    } else if (data && typeof data === 'object') {
      const ds = data.Ds || [];
      this.items = (ds || []).map((row: any) => new XpLeadListItem({...row}));
      this.msg = data.Msg?.en || data.Msg || '';
      this.validUserYN = data.ValidUserYN || data.UserValid?.ValidUserYN || '';
      this.recordCount = Number(
        data.NoOfRecord || (Array.isArray(ds) ? ds.length : 0),
      );
    } else {
      this.items = [];
      this.msg = '';
      this.validUserYN = '';
      this.recordCount = 0;
    }
  }

  public get Items(): XpLeadListItem[] {
    return this.items;
  }
  public get Msg(): string {
    return this.msg;
  }
  public get ValidUserYN(): string {
    return this.validUserYN;
  }
  public get NoOfRecord(): number {
    return this.recordCount;
  }
}
