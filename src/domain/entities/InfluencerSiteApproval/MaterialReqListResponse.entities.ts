export interface IMaterialReqListItem {
  lmm_id: number;
  row_no: number;
  lead_id: number;
  created_date: string;
  aprv_yn: string;
  total_value: number;
  smm_retailer_bill_thru: string | null;
}

export class MaterialReqListItem {
  private readonly lmm_id: number;
  private readonly row_no: number;
  private readonly lead_id: number;
  private readonly created_date: string;
  private readonly aprv_yn: string;
  private readonly total_value: number;
  private readonly smm_retailer_bill_thru: string | null;

  constructor(data: any) {
    this.lmm_id = Number(data?.lmm_id ?? 0);
    this.row_no = Number(data?.row_no ?? 0);
    this.lead_id = Number(data?.lead_id ?? 0);
    this.created_date = String(data?.created_date ?? '');
    this.aprv_yn = String(data?.aprv_yn ?? '');
    this.total_value = Number(data?.total_value ?? 0);
    this.smm_retailer_bill_thru =
      data?.smm_retailer_bill_thru !== undefined &&
      data?.smm_retailer_bill_thru !== null
        ? String(data.smm_retailer_bill_thru)
        : null;
  }

  public get LmmId(): number {
    return this.lmm_id;
  }

  public get RowNo(): number {
    return this.row_no;
  }

  public get LeadId(): number {
    return this.lead_id;
  }

  public get CreatedDate(): string {
    return this.created_date;
  }

  public get AprvYn(): string {
    return this.aprv_yn;
  }

  public get TotalValue(): number {
    return this.total_value;
  }

  public get SmmRetailerBillThru(): string | null {
    return this.smm_retailer_bill_thru;
  }
}

export class MaterialReqListResponse {
  private readonly materialReqList: MaterialReqListItem[];

  constructor(data: any[]) {
    this.materialReqList =
      data
        .find(item => item.Key === 'Tabel0')
        ?.Value?.map((item: any) => new MaterialReqListItem(item)) || [];
  }

  public get MaterialReqList(): MaterialReqListItem[] {
    return this.materialReqList;
  }
}
