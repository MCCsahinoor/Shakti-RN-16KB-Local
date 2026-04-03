export interface IRecordingItem {
  [key: string]: any;
}

export class RecordingItem {
  private readonly raw: IRecordingItem;
  constructor(props: IRecordingItem = {}) {
    this.raw = props;
  }
  public get Raw(): IRecordingItem {
    return this.raw;
  }
  public get Data(): IRecordingItem {
    return {...this.raw};
  }
}
