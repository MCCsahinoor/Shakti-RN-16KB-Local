export interface IDNDetails {
  dnrd_srl_no: number;
  dnrd_depot_code: string;
  dnrd_scheme_code: string;
  sch_scheme_name: string;
  dnrd_gift_code: string;
  gf_gift_name: string;
  dnrd_dealer_code: string;
  dnrd_site_code: string;
  dnrd_advice_type: string;
  dnrd_advice_no: string;
  dnrd_advice_date: string;
  dnrd_desp_qty: number;
  dnrd_desp_rate: number;
  total_desp_amount: number;
  dnrd_dn_amount: number;
  dnrd_order_srl: string;
  dnrd_release_date: string;
  dnrd_dn_no: string;
}

export class DNDetails implements IDNDetails {
  constructor(data: IDNDetails) {
    Object.assign(this, data);
  }

  // All properties from IDNDetails interface
  dnrd_srl_no!: number;
  dnrd_depot_code!: string;
  dnrd_scheme_code!: string;
  sch_scheme_name!: string;
  dnrd_gift_code!: string;
  gf_gift_name!: string;
  dnrd_dealer_code!: string;
  dnrd_site_code!: string;
  dnrd_advice_type!: string;
  dnrd_advice_no!: string;
  dnrd_advice_date!: string;
  dnrd_desp_qty!: number;
  dnrd_desp_rate!: number;
  total_desp_amount!: number;
  dnrd_dn_amount!: number;
  dnrd_order_srl!: string;
  dnrd_release_date!: string;
  dnrd_dn_no!: string;
}

export class DNDetailsResponse {
  private readonly details: DNDetails[];

  constructor(ds: any[]) {
    this.details = ds.map((item: any) => new DNDetails(item)) || [];
  }

  public get Details(): DNDetails[] {
    return this.details;
  }
}
