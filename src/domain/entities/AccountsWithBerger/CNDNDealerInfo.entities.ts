export interface ICNDNDealerInfo {
  dlr_dealer_name: string;
  dlr_dealer_code: string;
  frm_date: string;
  to_date: string;
}

export class CNDNDealerInfo {
  private readonly dlr_dealer_name: string;
  private readonly dlr_dealer_code: string;
  private readonly frm_date: string;
  private readonly to_date: string;

  constructor(props: ICNDNDealerInfo) {
    this.dlr_dealer_name = props.dlr_dealer_name;
    this.dlr_dealer_code = props.dlr_dealer_code;
    this.frm_date = props.frm_date;
    this.to_date = props.to_date;
  }

  public get DealerName(): string {
    return this.dlr_dealer_name;
  }

  public get DealerCode(): string {
    return this.dlr_dealer_code;
  }

  public get FromDate(): string {
    return this.frm_date;
  }

  public get ToDate(): string {
    return this.to_date;
  }
}
