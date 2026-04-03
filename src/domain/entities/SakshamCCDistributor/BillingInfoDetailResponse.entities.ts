export interface IBillingInfoDetailItem {
  bi_rtlr_code: string;
  bi_name: string;
  bi_address: string;
  bi_city: string;
  bi_pin: string;
  bi_tel: string;
  bi_email: string;
  bi_state: string;
  bi_gstin: string;
  bi_gstin_yn: string;
  dlr_dealer_name: string;
  listRetailerOrderEntryBillingInfoListModel: any | null;
}

export class BillingInfoDetailItem {
  private readonly bi_rtlr_code: string;
  private readonly bi_name: string;
  private readonly bi_address: string;
  private readonly bi_city: string;
  private readonly bi_pin: string;
  private readonly bi_tel: string;
  private readonly bi_email: string;
  private readonly bi_state: string;
  private readonly bi_gstin: string;
  private readonly bi_gstin_yn: string;
  private readonly dlr_dealer_name: string;
  private readonly listRetailerOrderEntryBillingInfoListModel: any | null;

  constructor(props: IBillingInfoDetailItem) {
    this.bi_rtlr_code = props.bi_rtlr_code || '';
    this.bi_name = props.bi_name || '';
    this.bi_address = props.bi_address || '';
    this.bi_city = props.bi_city || '';
    this.bi_pin = props.bi_pin || '';
    this.bi_tel = props.bi_tel || '';
    this.bi_email = props.bi_email || '';
    this.bi_state = props.bi_state || '';
    this.bi_gstin = props.bi_gstin || '';
    this.bi_gstin_yn = props.bi_gstin_yn || '';
    this.dlr_dealer_name = props.dlr_dealer_name || '';
    this.listRetailerOrderEntryBillingInfoListModel =
      props.listRetailerOrderEntryBillingInfoListModel || null;
  }

  public get BiRtlrCode(): string {
    return this.bi_rtlr_code;
  }

  public get BiName(): string {
    return this.bi_name;
  }

  public get BiAddress(): string {
    return this.bi_address;
  }

  public get BiCity(): string {
    return this.bi_city;
  }

  public get BiPin(): string {
    return this.bi_pin;
  }

  public get BiTel(): string {
    return this.bi_tel;
  }

  public get BiEmail(): string {
    return this.bi_email;
  }

  public get BiState(): string {
    return this.bi_state;
  }

  public get BiGstin(): string {
    return this.bi_gstin;
  }

  public get BiGstinYN(): string {
    return this.bi_gstin_yn;
  }

  public get DlrDealerName(): string {
    return this.dlr_dealer_name;
  }

  public get ListRetailerOrderEntryBillingInfoListModel(): any | null {
    return this.listRetailerOrderEntryBillingInfoListModel;
  }
}

export interface IBillingInfoDetailResponse {
  billingInfoDetail: BillingInfoDetailItem[];
}

export class BillingInfoDetailResponse {
  private readonly billingInfoDetail: BillingInfoDetailItem[];

  constructor(data: any[]) {
    this.billingInfoDetail =
      data
        .find(item => item.Key === 'Table0')
        ?.Value?.map((item: any) => new BillingInfoDetailItem(item)) || [];
  }

  public get BillingInfoDetail(): BillingInfoDetailItem[] {
    return this.billingInfoDetail;
  }
}
