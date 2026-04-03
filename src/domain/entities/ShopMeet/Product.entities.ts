export interface IProductItem {
  mpd_id: string;
  mpd_meet_id: string;
  prd_id: string;
  prd_name: string;
  mpd_remarks: string;
}

export class ProductItem {
  private readonly data: IProductItem;
  constructor(props: Partial<IProductItem> = {}) {
    this.data = {
      mpd_id: props.mpd_id || '',
      mpd_meet_id: props.mpd_meet_id || '',
      prd_id: props.prd_id || '',
      prd_name: props.prd_name || '',
      mpd_remarks: props.mpd_remarks || '',
    };
  }
  public get Data(): IProductItem {
    return this.data;
  }
  public get MpdId(): string {
    return this.data.mpd_id;
  }
  public get MpdMeetId(): string {
    return this.data.mpd_meet_id;
  }
  public get PrdId(): string {
    return this.data.prd_id;
  }
  public get PrdName(): string {
    return this.data.prd_name;
  }
  public get MpdRemarks(): string {
    return this.data.mpd_remarks;
  }
}
