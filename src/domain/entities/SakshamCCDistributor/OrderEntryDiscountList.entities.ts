export interface IOrderEntryDiscountDetailItem {
  d_dist_code: string;
  d_rtlr_code: string;
  d_brand_id: string;
  d_pergerntage: number;
  d_type_amt_percentage: string;
  oeb_desc: string;
  dlr_dealer_name: string;
}

export class OrderEntryDiscountDetailItem {
  private readonly d_dist_code: string;
  private readonly d_rtlr_code: string;
  private readonly d_brand_id: string;
  private readonly d_pergerntage: number;
  private readonly d_type_amt_percentage: string;
  private readonly oeb_desc: string;
  private readonly dlr_dealer_name: string;

  constructor(props: IOrderEntryDiscountDetailItem) {
    this.d_dist_code = props.d_dist_code || '';
    this.d_rtlr_code = props.d_rtlr_code || '';
    this.d_brand_id = props.d_brand_id || '';
    this.d_pergerntage = props.d_pergerntage || 0;
    this.d_type_amt_percentage = props.d_type_amt_percentage || '';
    this.oeb_desc = props.oeb_desc || '';
    this.dlr_dealer_name = props.dlr_dealer_name || '';
  }

  public get DistCode(): string {
    return this.d_dist_code;
  }
  public get RetailerCode(): string {
    return this.d_rtlr_code;
  }
  public get BrandId(): string {
    return this.d_brand_id;
  }
  public get Pergerntage(): number {
    return this.d_pergerntage;
  }
  public get TypeAmtPercentage(): string {
    return this.d_type_amt_percentage;
  }
  public get OebDesc(): string {
    return this.oeb_desc;
  }
  public get DealerName(): string {
    return this.dlr_dealer_name;
  }
}
