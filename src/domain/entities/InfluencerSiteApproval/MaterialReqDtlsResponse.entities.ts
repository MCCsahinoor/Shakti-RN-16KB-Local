export interface IMaterialReqDtlItem {
  lmd_id: number;
  srl_no: number;
  cat_code: string;
  cat_desc: string;
  grp_code: number;
  grp_desc: string;
  pkt_code: number;
  pkt_desc: string;
  product: string;
  asp_value: number;
  quantity: number;
  created_date: string;
  aprv_yn: string;
  aprv_pkt: number;
  aprv_asp: number;
  aprv_qty: number;
}

export class MaterialReqDtlItem {
  private readonly lmd_id: number;
  private readonly srl_no: number;
  private readonly cat_code: string;
  private readonly cat_desc: string;
  private readonly grp_code: number;
  private readonly grp_desc: string;
  private readonly pkt_code: number;
  private readonly pkt_desc: string;
  private readonly product: string;
  private readonly asp_value: number;
  private readonly quantity: number;
  private readonly created_date: string;
  private readonly aprv_yn: string;
  private readonly aprv_pkt: number;
  private readonly aprv_asp: number;
  private aprv_qty: number;

  constructor(data: any) {
    this.lmd_id = Number(data?.lmd_id ?? 0);
    this.srl_no = Number(data?.srl_no ?? 0);
    this.cat_code = String(data?.cat_code ?? '');
    this.cat_desc = String(data?.cat_desc ?? '');
    this.grp_code = Number(data?.grp_code ?? 0);
    this.grp_desc = String(data?.grp_desc ?? '');
    this.pkt_code = Number(data?.pkt_code ?? 0);
    this.pkt_desc = String(data?.pkt_desc ?? '');
    this.product = String(data?.product ?? '');
    this.asp_value = Number(data?.asp_value ?? 0);
    this.quantity = Number(data?.quantity ?? 0);
    this.created_date = String(data?.created_date ?? '');
    this.aprv_yn = String(data?.aprv_yn ?? '');
    this.aprv_pkt = Number(data?.aprv_pkt ?? 0);
    this.aprv_asp = Number(data?.aprv_asp ?? 0);
    this.aprv_qty = Number(data?.aprv_qty ?? 0);
  }

  public get LmdId(): number {
    return this.lmd_id;
  }

  public get SerialNo(): number {
    return this.srl_no;
  }

  public get CategoryCode(): string {
    return this.cat_code;
  }

  public get CategoryDescription(): string {
    return this.cat_desc;
  }

  public get GroupCode(): number {
    return this.grp_code;
  }

  public get GroupDescription(): string {
    return this.grp_desc;
  }

  public get PackCode(): number {
    return this.pkt_code;
  }

  public get PackDescription(): string {
    return this.pkt_desc;
  }

  public get Product(): string {
    return this.product;
  }

  public get AspValue(): number {
    return this.asp_value;
  }

  public get Quantity(): number {
    return this.quantity;
  }

  public get CreatedDate(): string {
    return this.created_date;
  }

  public get ApprovalYn(): string {
    return this.aprv_yn;
  }

  public get ApprovedPack(): number {
    return this.aprv_pkt;
  }

  public get ApprovedAsp(): number {
    return this.aprv_asp;
  }

  public get ApprovedQty(): number {
    return this.aprv_qty;
  }

  public set ApprovedQty(value: number) {
    this.aprv_qty = Number(value) || 0;
  }
}

export interface IMaterialReqDtlPackItem {
  pkt_code: number;
  pkt_desc: string;
  asp_value: number;
  cat_code: string;
  grp_code: number;
}

export class MaterialReqDtlPackItem {
  private readonly pkt_code: number;
  private readonly pkt_desc: string;
  private readonly asp_value: number;
  private readonly cat_code: string;
  private readonly grp_code: number;

  constructor(data: any) {
    this.pkt_code = Number(data?.pkt_code ?? 0);
    this.pkt_desc = String(data?.pkt_desc ?? '');
    this.asp_value = Number(data?.asp_value ?? 0);
    this.cat_code = String(data?.cat_code ?? '');
    this.grp_code = Number(data?.grp_code ?? 0);
  }

  public get PackCode(): number {
    return this.pkt_code;
  }

  public get PackDescription(): string {
    return this.pkt_desc;
  }

  public get AspValue(): number {
    return this.asp_value;
  }

  public get CategoryCode(): string {
    return this.cat_code;
  }

  public get GroupCode(): number {
    return this.grp_code;
  }
}

export class MaterialReqDtlsResponse {
  private readonly details: MaterialReqDtlItem[];
  private readonly packs: MaterialReqDtlPackItem[];

  constructor(data: any[]) {
    this.details =
      data
        .find(item => item.Key === 'Tabel0')
        ?.Value?.map((item: any) => new MaterialReqDtlItem(item)) || [];

    this.packs =
      data
        .find(item => item.Key === 'Tabel1')
        ?.Value?.map((item: any) => new MaterialReqDtlPackItem(item)) || [];
  }

  public get Details(): MaterialReqDtlItem[] {
    return this.details;
  }

  public get Packs(): MaterialReqDtlPackItem[] {
    return this.packs;
  }
}
