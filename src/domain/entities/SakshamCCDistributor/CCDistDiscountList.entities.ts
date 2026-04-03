export interface ICCDistDiscountDetailItem {
  d_dist_code: string;
  d_sd_id: string;
  d_brand_id: string;
  d_pergerntage: string;
  d_type_amt_percentage: string;
  oeb_desc: string;
  dlr_dealer_name: string;
  listCCDistDiscountModel: any | null;
  listCCDistDistinctDiscountModel: any | null;
}

export class CCDistDiscountDetailItem {
  private readonly d_dist_code: string;
  private readonly d_sd_id: string;
  private readonly d_brand_id: string;
  private readonly d_pergerntage: string;
  private readonly d_type_amt_percentage: string;
  private readonly oeb_desc: string;
  private readonly dlr_dealer_name: string;
  private readonly listCCDistDiscountModel: any | null;
  private readonly listCCDistDistinctDiscountModel: any | null;

  constructor(props: ICCDistDiscountDetailItem) {
    this.d_dist_code = props.d_dist_code || '';
    this.d_sd_id = props.d_sd_id || '';
    this.d_brand_id = props.d_brand_id || '';
    this.d_pergerntage = props.d_pergerntage || '0.00';
    this.d_type_amt_percentage = props.d_type_amt_percentage || '';
    this.oeb_desc = props.oeb_desc || '';
    this.dlr_dealer_name = props.dlr_dealer_name || '';
    this.listCCDistDiscountModel = props.listCCDistDiscountModel || null;
    this.listCCDistDistinctDiscountModel =
      props.listCCDistDistinctDiscountModel || null;
  }

  public get DistCode(): string {
    return this.d_dist_code;
  }
  public get SdId(): string {
    return this.d_sd_id;
  }
  public get BrandId(): string {
    return this.d_brand_id;
  }
  public get Pergerntage(): string {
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
  public get ListCCDistDiscountModel(): any | null {
    return this.listCCDistDiscountModel;
  }
  public get ListCCDistDistinctDiscountModel(): any | null {
    return this.listCCDistDistinctDiscountModel;
  }
}
