export interface IDistributorListItem {
  ddl_depot_code: string;
  ddl_distributor_code: string;
}

export class DistributorListItem {
  private readonly ddl_depot_code: string;
  private readonly ddl_distributor_code: string;

  constructor(props: IDistributorListItem) {
    this.ddl_depot_code = props.ddl_depot_code;
    this.ddl_distributor_code = props.ddl_distributor_code;
  }

  public get DepotCode(): string {
    return this.ddl_depot_code;
  }
  public get DistributorCode(): string {
    return this.ddl_distributor_code;
  }
}

export interface IDistributorListResponse {
  distributorList: DistributorListItem[];
}

export class DistributorListResponse {
  private readonly distributorList: DistributorListItem[];

  constructor(data: any[]) {
    this.distributorList =
      data
        .find(item => item.Key === 'Table0')
        ?.Value?.map((item: any) => new DistributorListItem(item)) || [];
  }

  public get DistributorList(): DistributorListItem[] {
    return this.distributorList;
  }
}
