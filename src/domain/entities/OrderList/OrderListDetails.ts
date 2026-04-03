export interface IOrderListDetails {
  dlr_dealer_name: string;
  ord_hdr_id: number;
  ORD_ID: string;
  ORD_DT: string;
  ORD_VAL: number;
  ORD_STATUS: string;
  TRX_NO: string;
  TRX_DATE: string;
  despatch_number: string;
  despatch_date: string;
  ORA_ORD_NO: string;
  ORA_ORD_DT: string;
}

export class OrderListDetails {
  private readonly dlr_dealer_name: string;
  private readonly ord_hdr_id: number;
  private readonly ORD_ID: string;
  private readonly ORD_DT: string;
  private readonly ORD_VAL: number;
  private readonly ORD_STATUS: string;
  private readonly TRX_NO: string;
  private readonly TRX_DATE: string;
  private readonly despatch_number: string;
  private readonly despatch_date: string;
  private readonly ORA_ORD_NO: string;
  private readonly ORA_ORD_DT: string;

  constructor(props: IOrderListDetails) {
    this.dlr_dealer_name = props.dlr_dealer_name;
    this.ord_hdr_id = props.ord_hdr_id;
    this.ORD_ID = props.ORD_ID;
    this.ORD_DT = props.ORD_DT;
    this.ORD_VAL = props.ORD_VAL;
    this.ORD_STATUS = props.ORD_STATUS;
    this.TRX_NO = props.TRX_NO;
    this.TRX_DATE = props.TRX_DATE;
    this.despatch_number = props.despatch_number;
    this.despatch_date = props.despatch_date;
    this.ORA_ORD_NO = props.ORA_ORD_NO;
    this.ORA_ORD_DT = props.ORA_ORD_DT;
  }

  public get DlrDealerName(): string {
    return this.dlr_dealer_name;
  }

  public get OrdHdrId(): number {
    return this.ord_hdr_id;
  }

  public get ORDID(): string {
    return this.ORD_ID;
  }

  public get ORDDT(): string {
    return this.ORD_DT;
  }

  public get ORDVAL(): number {
    return this.ORD_VAL;
  }

  public get ORDSTATUS(): string {
    return this.ORD_STATUS;
  }

  public get TRXNO(): string {
    return this.TRXNO;
  }

  public get TRXDATE(): string {
    return this.TRX_DATE;
  }

  public get DespatchNumber(): string {
    return this.despatch_number;
  }

  public get DespatchDate(): string {
    return this.despatch_date;
  }

  public get ORAORDNO(): string {
    return this.ORA_ORD_NO;
  }

  public get ORAORDDT(): string {
    return this.ORA_ORD_DT;
  }
}
