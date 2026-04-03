export interface ICNListItem {
  painter_name: string | null;
  painter_mobile: string | null;
  payment_date: string | null;
  doc_ref_no: string;
  doc_ref_no_dt: string;
  cn_id: number;
  tot_amt: number | null;
  dt: string | null;
  amt: number;
  msg: string | null;
  normal_exception: string | null;
  consumed_by: string | null;
  product_name: string | null;
  token: string | null;
  valueTokenList?: any | null;
}

export class CNListItem {
  private readonly painter_name: string | null;
  private readonly painter_mobile: string | null;
  private readonly payment_date: string | null;
  private readonly doc_ref_no: string;
  private readonly doc_ref_no_dt: string;
  private readonly cn_id: number;
  private readonly tot_amt: number | null;
  private readonly dt: string | null;
  private readonly amt: number;
  private readonly msg: string | null;
  private readonly normal_exception: string | null;
  private readonly consumed_by: string | null;
  private readonly product_name: string | null;
  private readonly token: string | null;
  private readonly valueTokenList: any | null;

  constructor(props: ICNListItem) {
    this.painter_name = props.painter_name || null;
    this.painter_mobile = props.painter_mobile || null;
    this.payment_date = props.payment_date || null;
    this.doc_ref_no = props.doc_ref_no || '';
    this.doc_ref_no_dt = props.doc_ref_no_dt || '';
    this.cn_id = props.cn_id || 0;
    this.tot_amt = props.tot_amt || null;
    this.dt = props.dt || null;
    this.amt = props.amt || 0;
    this.msg = props.msg || null;
    this.normal_exception = props.normal_exception || null;
    this.consumed_by = props.consumed_by || null;
    this.product_name = props.product_name || null;
    this.token = props.token || null;
    this.valueTokenList = props.valueTokenList || null;
  }

  public get PainterName(): string | null {
    return this.painter_name;
  }

  public get PainterMobile(): string | null {
    return this.painter_mobile;
  }

  public get PaymentDate(): string | null {
    return this.payment_date;
  }

  public get DocRefNo(): string {
    return this.doc_ref_no;
  }

  public get DocRefNoDt(): string {
    return this.doc_ref_no_dt;
  }

  public get CNId(): number {
    return this.cn_id;
  }

  public get TotAmt(): number | null {
    return this.tot_amt;
  }

  public get Dt(): string | null {
    return this.dt;
  }

  public get Amt(): number {
    return this.amt;
  }

  public get Msg(): string | null {
    return this.msg;
  }

  public get NormalException(): string | null {
    return this.normal_exception;
  }

  public get ConsumedBy(): string | null {
    return this.consumed_by;
  }

  public get ProductName(): string | null {
    return this.product_name;
  }

  public get Token(): string | null {
    return this.token;
  }

  public get ValueTokenList(): any | null {
    return this.valueTokenList;
  }
}

export interface ICNListVr1Response {
  cnList: CNListItem[];
}

export class CNListVr1Response {
  private readonly cnList: CNListItem[];

  constructor(data: any[]) {
    this.cnList =
      data
        .find(item => item.Key === 'Table0')
        ?.Value?.map((item: any) => new CNListItem(item)) || [];
  }

  public get CNList(): CNListItem[] {
    return this.cnList;
  }
}
