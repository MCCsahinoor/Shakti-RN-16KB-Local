export interface IDistGetListItem {
  oh_id: string;
  oh_display_id: string;
  oh_confirmed_on: string;
  oh_status: string;
  oh_status_desc: string;
  tot_item: number;
  ord_val: number;
  listRetailerOrderApprovalListModel: any;
}

export class DistGetListItem {
  private readonly oh_id: string;
  private readonly oh_display_id: string;
  private readonly oh_confirmed_on: string;
  private readonly oh_status: string;
  private readonly oh_status_desc: string;
  private readonly tot_item: number;
  private readonly ord_val: number;
  private readonly listRetailerOrderApprovalListModel: any;

  constructor(props: IDistGetListItem) {
    this.oh_id = props.oh_id;
    this.oh_display_id = props.oh_display_id;
    this.oh_confirmed_on = props.oh_confirmed_on;
    this.oh_status = props.oh_status;
    this.oh_status_desc = props.oh_status_desc;
    this.tot_item = props.tot_item;
    this.ord_val = props.ord_val;
    this.listRetailerOrderApprovalListModel =
      props.listRetailerOrderApprovalListModel;
  }

  public get OhId(): string {
    return this.oh_id;
  }
  public get OhDisplayId(): string {
    return this.oh_display_id;
  }
  public get OhConfirmedOn(): string {
    return this.oh_confirmed_on;
  }
  public get OhStatus(): string {
    return this.oh_status;
  }
  public get OhStatusDesc(): string {
    return this.oh_status_desc;
  }
  public get TotItem(): number {
    return this.tot_item;
  }
  public get OrdVal(): number {
    return this.ord_val;
  }
  public get ListRetailerOrderApprovalListModel(): any {
    return this.listRetailerOrderApprovalListModel;
  }
}

export interface IDistGetListResponse {
  distGetList: DistGetListItem[];
}

export class DistGetListResponse {
  private readonly distGetList: DistGetListItem[];

  constructor(data: any[]) {
    this.distGetList =
      data
        .find(item => item.Key === 'Table0')
        ?.Value?.map((item: any) => new DistGetListItem(item)) || [];
  }

  public get DistGetList(): DistGetListItem[] {
    return this.distGetList;
  }
}
