export interface IMeetImageItem {
  mi_id: string;
  mi_meet_id: string;
  mi_image_file: string;
  image_file: string;
}

export class MeetImageItem {
  private readonly data: IMeetImageItem;
  constructor(props: Partial<IMeetImageItem> = {}) {
    this.data = {
      mi_id: props.mi_id || '',
      mi_meet_id: props.mi_meet_id || '',
      mi_image_file: props.mi_image_file || '',
      image_file: props.image_file || '',
    };
  }
  public get Data(): IMeetImageItem {
    return this.data;
  }
  public get MiId(): string {
    return this.data.mi_id;
  }
  public get MiMeetId(): string {
    return this.data.mi_meet_id;
  }
  public get MiImageFile(): string {
    return this.data.mi_image_file;
  }
  public get ImageFile(): string {
    return this.data.image_file;
  }
}
