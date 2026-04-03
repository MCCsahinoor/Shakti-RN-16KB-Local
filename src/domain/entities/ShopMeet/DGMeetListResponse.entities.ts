export interface IDGMeetListItem {
  depot_regn: string;
  depot_name: string;
  dist_code: string;
  dist_name: string;
  retailer_name: string;
  meet_type: string;
  mm_meet_id: string;
  display_meet_id: string;
  meet_date: string;
  mp_executed_yn: string;
  mm_closed_yn: string;
  planned_by: string;
  mm_status: string;
  mm_cn_no: string;
  mm_cn_date: string;
  mm_cn_amount: string;
  meet_from: string;
}

export class DGMeetListItem {
  private readonly depot_regn: string;
  private readonly depot_name: string;
  private readonly dist_code: string;
  private readonly dist_name: string;
  private readonly retailer_name: string;
  private readonly meet_type: string;
  private readonly mm_meet_id: string;
  private readonly display_meet_id: string;
  private readonly meet_date: string;
  private readonly mp_executed_yn: string;
  private readonly mm_closed_yn: string;
  private readonly planned_by: string;
  private readonly mm_status: string;
  private readonly mm_cn_no: string;
  private readonly mm_cn_date: string;
  private readonly mm_cn_amount: string;
  private readonly meet_from: string;

  constructor(props: IDGMeetListItem) {
    this.depot_regn = props.depot_regn || '';
    this.depot_name = props.depot_name || '';
    this.dist_code = props.dist_code || '';
    this.dist_name = props.dist_name || '';
    this.retailer_name = props.retailer_name || '';
    this.meet_type = props.meet_type || '';
    this.mm_meet_id = props.mm_meet_id || '';
    this.display_meet_id = props.display_meet_id || '';
    this.meet_date = props.meet_date || '';
    this.mp_executed_yn = props.mp_executed_yn || '';
    this.mm_closed_yn = props.mm_closed_yn || '';
    this.planned_by = props.planned_by || '';
    this.mm_status = props.mm_status || '';
    this.mm_cn_no = props.mm_cn_no || '';
    this.mm_cn_date = props.mm_cn_date || '';
    this.mm_cn_amount = props.mm_cn_amount || '';
    this.meet_from = props.meet_from || '';
  }

  public get DepotRegn(): string {
    return this.depot_regn;
  }

  public get DepotName(): string {
    return this.depot_name;
  }

  public get DistCode(): string {
    return this.dist_code;
  }

  public get DistName(): string {
    return this.dist_name;
  }

  public get RetailerName(): string {
    return this.retailer_name;
  }

  public get MeetType(): string {
    return this.meet_type;
  }

  public get MmMeetId(): string {
    return this.mm_meet_id;
  }

  public get DisplayMeetId(): string {
    return this.display_meet_id;
  }

  public get MeetDate(): string {
    return this.meet_date;
  }

  public get MpExecutedYn(): string {
    return this.mp_executed_yn;
  }

  public get MmClosedYn(): string {
    return this.mm_closed_yn;
  }

  public get PlannedBy(): string {
    return this.planned_by;
  }

  public get MmStatus(): string {
    return this.mm_status;
  }

  public get MmCnNo(): string {
    return this.mm_cn_no;
  }

  public get MmCnDate(): string {
    return this.mm_cn_date;
  }

  public get MmCnAmount(): string {
    return this.mm_cn_amount;
  }

  public get MeetFrom(): string {
    return this.meet_from;
  }
}

export interface IDGMeetListResponse {
  dgMeetList: DGMeetListItem[];
}

export class DGMeetListResponse {
  private readonly dgMeetList: DGMeetListItem[];

  constructor(data: any[]) {
    this.dgMeetList =
      data
        .find(item => item.Key === 'Table0')
        ?.Value?.map((item: any) => new DGMeetListItem(item)) || [];
  }

  public get DGMeetList(): DGMeetListItem[] {
    return this.dgMeetList;
  }
}
