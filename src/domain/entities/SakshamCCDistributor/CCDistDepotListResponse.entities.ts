export interface ICCDistDepotItem {
  org_code: string;
  org_name: string;
}

export class CCDistDepotItem {
  private readonly org_code: string = '';
  private readonly org_name: string = '';

  constructor(data: Partial<ICCDistDepotItem>) {
    this.org_code = data.org_code ?? '';
    this.org_name = data.org_name ?? '';
  }

  public get OrgCode(): string {
    return this.org_code;
  }

  public get OrgName(): string {
    return this.org_name;
  }
}

export class CCDistDepotListResponse {
  private readonly depotList: CCDistDepotItem[];

  constructor(data: any[]) {
    this.depotList =
      data
        .find(item => item.Key === 'Table0')
        ?.Value?.map((item: ICCDistDepotItem) => new CCDistDepotItem(item)) ||
      [];
  }

  public get DepotList(): CCDistDepotItem[] {
    return this.depotList;
  }
}
