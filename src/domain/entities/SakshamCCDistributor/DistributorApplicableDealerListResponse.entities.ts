export interface IDistributorApplicableDealerItem {
  depot_code: string;
  dealer_code: string;
  dealer_name: string;
  seq: number;
}

export class DistributorApplicableDealerItem {
  private readonly depot_code: string;
  private readonly dealer_code: string;
  private readonly dealer_name: string;
  private readonly seq: number;

  constructor(props: IDistributorApplicableDealerItem) {
    this.depot_code = props.depot_code;
    this.dealer_code = props.dealer_code;
    this.dealer_name = props.dealer_name;
    this.seq = props.seq;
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
  public get Seq(): number {
    return this.seq;
  }
}

export interface IDistributorApplicableDealerListResponse {
  dealerList: DistributorApplicableDealerItem[];
}

export class DistributorApplicableDealerListResponse {
  private readonly dealerList: DistributorApplicableDealerItem[];

  constructor(data: any[]) {
    this.dealerList =
      data
        .find(item => item.Key === 'Tabel0')
        ?.Value?.map(
          (item: any) => new DistributorApplicableDealerItem(item),
        ) || [];
  }

  public get DealerList(): DistributorApplicableDealerItem[] {
    return this.dealerList;
  }
}
