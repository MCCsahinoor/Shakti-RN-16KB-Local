export interface IDealerReconRetailerItem {
  dealer_code: string;
  dealer_name: string;
}

export class DealerReconRetailerItem {
  public readonly dealer_code: string;
  public readonly dealer_name: string;

  constructor(props: IDealerReconRetailerItem) {
    this.dealer_code = props.dealer_code || '';
    this.dealer_name = props.dealer_name || '';
  }
}

export class DealerReconRetailerListResponse {
  private readonly dealers: DealerReconRetailerItem[];

  constructor(data: any[]) {
    this.dealers = Array.isArray(data)
      ? data.map((item: any) => new DealerReconRetailerItem(item))
      : [];
  }

  public get Dealers(): DealerReconRetailerItem[] {
    return this.dealers;
  }
}
