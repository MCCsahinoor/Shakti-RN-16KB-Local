export interface IPrimaryInfoItem {
  depot_regn: string;
  depot: string;
  dlr_code: string;
  dlr_name: string;
  retailer_code: string;
  retailer_name: string;
  mm_meet_type: string;
  display_meet_id: string;
  planned_by: string;
  executed_by: string;
  meet_date: string;
  meet_date1: string;
  mp_executed_yn: string;
  mm_meet_id: string;
  mm_depot_code: string;
  mm_meet_location: string;
  mm_location_code: string;
  mm_location_other: string;
  mm_mom: string;
  mm_executed_yn: string;
  plan_update_yn: string;
  attn_update_yn: string;
  mm_closeded_yn: string;
  meet_type: string;
  per_head_cost: string;
  total_cost: string;
  mm_terr_code: string;
  mm_no_of_attendees: string;
  mm_budget_expense: string;
  mm_per_painter_cost: string;
  mm_status: string;
  mm_cost: string;
  is_edit_yn: string;
  bill_img_update_yn: string;
  bill_img_msg: string;
}

export class PrimaryInfoItem {
  private readonly data: IPrimaryInfoItem;
  constructor(props: Partial<IPrimaryInfoItem> = {}) {
    this.data = {
      depot_regn: props.depot_regn || '',
      depot: props.depot || '',
      dlr_code: props.dlr_code || '',
      dlr_name: props.dlr_name || '',
      retailer_code: props.retailer_code || '',
      retailer_name: props.retailer_name || '',
      mm_meet_type: props.mm_meet_type || '',
      display_meet_id: props.display_meet_id || '',
      planned_by: props.planned_by || '',
      executed_by: props.executed_by || '',
      meet_date: props.meet_date || '',
      meet_date1: props.meet_date1 || '',
      mp_executed_yn: props.mp_executed_yn || '',
      mm_meet_id: props.mm_meet_id || '',
      mm_depot_code: props.mm_depot_code || '',
      mm_meet_location: props.mm_meet_location || '',
      mm_location_code: props.mm_location_code || '',
      mm_location_other: props.mm_location_other || '',
      mm_mom: props.mm_mom || '',
      mm_executed_yn: props.mm_executed_yn || '',
      plan_update_yn: props.plan_update_yn || '',
      attn_update_yn: props.attn_update_yn || '',
      mm_closeded_yn: props.mm_closeded_yn || '',
      meet_type: props.meet_type || '',
      per_head_cost: props.per_head_cost || '',
      total_cost: props.total_cost || '',
      mm_terr_code: props.mm_terr_code || '',
      mm_no_of_attendees: props.mm_no_of_attendees || '',
      mm_budget_expense: props.mm_budget_expense || '',
      mm_per_painter_cost: props.mm_per_painter_cost || '',
      mm_status: props.mm_status || '',
      mm_cost: props.mm_cost || '',
      is_edit_yn: props.is_edit_yn || '',
      bill_img_update_yn: props.bill_img_update_yn || '',
      bill_img_msg: props.bill_img_msg || '',
    };
  }
  public get Data(): IPrimaryInfoItem {
    return this.data;
  }
  // field getters
  public get DepotRegn(): string {
    return this.data.depot_regn;
  }
  public get Depot(): string {
    return this.data.depot;
  }
  public get DlrCode(): string {
    return this.data.dlr_code;
  }
  public get DlrName(): string {
    return this.data.dlr_name;
  }
  public get RetailerCode(): string {
    return this.data.retailer_code;
  }
  public get RetailerName(): string {
    return this.data.retailer_name;
  }
  public get MmMeetType(): string {
    return this.data.mm_meet_type;
  }
  public get DisplayMeetId(): string {
    return this.data.display_meet_id;
  }
  public get PlannedBy(): string {
    return this.data.planned_by;
  }
  public get ExecutedBy(): string {
    return this.data.executed_by;
  }
  public get MeetDate(): string {
    return this.data.meet_date;
  }
  public get MeetDate1(): string {
    return this.data.meet_date1;
  }
  public get MpExecutedYn(): string {
    return this.data.mp_executed_yn;
  }
  public get MmMeetId(): string {
    return this.data.mm_meet_id;
  }
  public get MmDepotCode(): string {
    return this.data.mm_depot_code;
  }
  public get MmMeetLocation(): string {
    return this.data.mm_meet_location;
  }
  public get MmLocationCode(): string {
    return this.data.mm_location_code;
  }
  public get MmLocationOther(): string {
    return this.data.mm_location_other;
  }
  public get MmMom(): string {
    return this.data.mm_mom;
  }
  public get MmExecutedYn(): string {
    return this.data.mm_executed_yn;
  }
  public get PlanUpdateYn(): string {
    return this.data.plan_update_yn;
  }
  public get AttnUpdateYn(): string {
    return this.data.attn_update_yn;
  }
  public get MmClosededYn(): string {
    return this.data.mm_closeded_yn;
  }
  public get MeetType(): string {
    return this.data.meet_type;
  }
  public get PerHeadCost(): string {
    return this.data.per_head_cost;
  }
  public get TotalCost(): string {
    return this.data.total_cost;
  }
  public get MmTerrCode(): string {
    return this.data.mm_terr_code;
  }
  public get MmNoOfAttendees(): string {
    return this.data.mm_no_of_attendees;
  }
  public get MmBudgetExpense(): string {
    return this.data.mm_budget_expense;
  }
  public get MmPerPainterCost(): string {
    return this.data.mm_per_painter_cost;
  }
  public get MmStatus(): string {
    return this.data.mm_status;
  }
  public get MmCost(): string {
    return this.data.mm_cost;
  }
  public get IsEditYn(): string {
    return this.data.is_edit_yn;
  }
  public get BillImgUpdateYn(): string {
    return this.data.bill_img_update_yn;
  }
  public get BillImgMsg(): string {
    return this.data.bill_img_msg;
  }
}
