export interface IDistPendingRtlrOrderDetails {
  oh_id: string;
  oh_display_id: string;
  oh_confirmed_on: string;
  order_val: number;
  listDistPendingRetailerListModel: any | null;
}

export class DistPendingRtlrOrderDetails {
  private readonly oh_id: string;
  private readonly oh_display_id: string;
  private readonly oh_confirmed_on: string;
  private readonly order_val: number;
  private readonly listDistPendingRetailerListModel: any | null;

  constructor(props: IDistPendingRtlrOrderDetails) {
    this.oh_id = props.oh_id;
    this.oh_display_id = props.oh_display_id;
    this.oh_confirmed_on = props.oh_confirmed_on;
    this.order_val = props.order_val;
    this.listDistPendingRetailerListModel =
      props.listDistPendingRetailerListModel;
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

  public get OrderVal(): number {
    return this.order_val;
  }

  public get ListDistPendingRetailerListModel(): any | null {
    return this.listDistPendingRetailerListModel;
  }
}
