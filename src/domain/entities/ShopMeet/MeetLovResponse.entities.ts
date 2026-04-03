export interface IMeetLovItem {
  lov_type: string;
  lov_code: string;
  lov_value: string;
  lov_shrt_desc: string;
  lov_value_seq: string;
  lov_field1_value: string;
  lov_field2_value: string;
  lov_field3_value: string;
}

export class MeetLovItem {
  private readonly lov_type: string;
  private readonly lov_code: string;
  private readonly lov_value: string;
  private readonly lov_shrt_desc: string;
  private readonly lov_value_seq: string;
  private readonly lov_field1_value: string;
  private readonly lov_field2_value: string;
  private readonly lov_field3_value: string;

  constructor(props: IMeetLovItem) {
    this.lov_type = props.lov_type || '';
    this.lov_code = props.lov_code || '';
    this.lov_value = props.lov_value || '';
    this.lov_shrt_desc = props.lov_shrt_desc || '';
    this.lov_value_seq = props.lov_value_seq || '';
    this.lov_field1_value = props.lov_field1_value || '';
    this.lov_field2_value = props.lov_field2_value || '';
    this.lov_field3_value = props.lov_field3_value || '';
  }

  public get LovType(): string {
    return this.lov_type;
  }

  public get LovCode(): string {
    return this.lov_code;
  }

  public get LovValue(): string {
    return this.lov_value;
  }

  public get LovShrtDesc(): string {
    return this.lov_shrt_desc;
  }

  public get LovValueSeq(): string {
    return this.lov_value_seq;
  }

  public get LovField1Value(): string {
    return this.lov_field1_value;
  }

  public get LovField2Value(): string {
    return this.lov_field2_value;
  }

  public get LovField3Value(): string {
    return this.lov_field3_value;
  }
}

export interface IMeetLovResponse {
  meetLovList: MeetLovItem[];
}

export class MeetLovResponse {
  private readonly meetLovList: MeetLovItem[];

  constructor(data: any[]) {
    this.meetLovList =
      data
        .find(item => item.Key === 'Table0')
        ?.Value?.map((item: any) => new MeetLovItem(item)) || [];
  }

  public get MeetLovList(): MeetLovItem[] {
    return this.meetLovList;
  }
}
