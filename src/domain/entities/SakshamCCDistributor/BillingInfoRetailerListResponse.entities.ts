export interface IBillingInfoRetailerItem {
  depot_code: string;
  dealer_code: string;
  dealer_name: string;
  billing_info_yn: string;
  listRetailerBillingInfoListModel: any | null;
}

export class BillingInfoRetailerItem {
  private readonly depot_code: string;
  private readonly dealer_code: string;
  private readonly dealer_name: string;
  private readonly billing_info_yn: string;
  private readonly listRetailerBillingInfoListModel: any | null;

  constructor(props: IBillingInfoRetailerItem) {
    this.depot_code = props.depot_code || '';
    this.dealer_code = props.dealer_code || '';
    this.dealer_name = props.dealer_name || '';
    this.billing_info_yn = props.billing_info_yn || 'N';
    this.listRetailerBillingInfoListModel =
      props.listRetailerBillingInfoListModel || null;
  }

  public get DepotCode(): string {
    return this.depot_code;
  }

  public get DealerCode(): string {
    return this.dealer_code;
  }

  public get DealerName(): string {
    return this.dealer_name;
  }

  public get BillingInfoYN(): string {
    return this.billing_info_yn;
  }

  public get ListRetailerBillingInfoListModel(): any | null {
    return this.listRetailerBillingInfoListModel;
  }
}

export interface IBillingInfoRetailerListResponse {
  retailerList: BillingInfoRetailerItem[];
}

export class BillingInfoRetailerListResponse {
  private readonly retailerList: BillingInfoRetailerItem[];

  constructor(data: any[]) {
    this.retailerList =
      data
        .find(item => item.Key === 'Table0')
        ?.Value?.map((item: any) => new BillingInfoRetailerItem(item)) || [];
  }

  public get RetailerList(): BillingInfoRetailerItem[] {
    return this.retailerList;
  }
}
