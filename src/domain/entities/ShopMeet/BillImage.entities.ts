export interface IBillImageItem {
  mb_id: string;
  mb_meet_id: string;
  mb_image_file: string;
  bill_file: string;
  mb_remarks: string;
}

export class BillImageItem {
  private readonly data: IBillImageItem;
  constructor(props: Partial<IBillImageItem> = {}) {
    this.data = {
      mb_id: props.mb_id || '',
      mb_meet_id: props.mb_meet_id || '',
      mb_image_file: props.mb_image_file || '',
      bill_file: props.bill_file || '',
      mb_remarks: props.mb_remarks || '',
    };
  }
  public get Data(): IBillImageItem {
    return this.data;
  }
  public get MbId(): string {
    return this.data.mb_id;
  }
  public get MbMeetId(): string {
    return this.data.mb_meet_id;
  }
  public get MbImageFile(): string {
    return this.data.mb_image_file;
  }
  public get BillFile(): string {
    return this.data.bill_file;
  }
  public get MbRemarks(): string {
    return this.data.mb_remarks;
  }
}
