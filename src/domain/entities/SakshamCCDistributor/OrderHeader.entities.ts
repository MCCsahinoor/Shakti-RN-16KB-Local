export interface IOrderHeader {
  oh_id: string;
  oh_display_id: string;
  oh_status: string;
  oh_status_desc: string;
  oh_dist_update_on: string;
  listOrderEntryGetHdrModel: any | null;
  listOrderEntryGetDtlsModel: any | null;
}

export class OrderHeader {
  private readonly oh_id: string;
  private readonly oh_display_id: string;
  private readonly oh_status: string;
  private readonly oh_status_desc: string;
  private readonly oh_dist_update_on: string;
  private readonly listOrderEntryGetHdrModel: any | null;
  private readonly listOrderEntryGetDtlsModel: any | null;

  constructor(props: IOrderHeader) {
    this.oh_id = props.oh_id || '';
    this.oh_display_id = props.oh_display_id || '';
    this.oh_status = props.oh_status || '';
    this.oh_status_desc = props.oh_status_desc || '';
    this.oh_dist_update_on = props.oh_dist_update_on || '';
    this.listOrderEntryGetHdrModel = props.listOrderEntryGetHdrModel ?? null;
    this.listOrderEntryGetDtlsModel = props.listOrderEntryGetDtlsModel ?? null;
  }

  public get OhId(): string {
    return this.oh_id;
  }

  public get OhDisplayId(): string {
    return this.oh_display_id;
  }

  public get OhStatus(): string {
    return this.oh_status;
  }

  public get OhStatusDesc(): string {
    return this.oh_status_desc;
  }

  public get OhDistUpdateOn(): string {
    return this.oh_dist_update_on;
  }

  public get ListOrderEntryGetHdrModel(): any | null {
    return this.listOrderEntryGetHdrModel;
  }

  public get ListOrderEntryGetDtlsModel(): any | null {
    return this.listOrderEntryGetDtlsModel;
  }
}
