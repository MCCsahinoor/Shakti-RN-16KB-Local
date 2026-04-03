export interface ILovPaymentMethodDetails {
  lov_type: string;
  lov_code: string;
  lov_value: string;
  lov_shrt_desc: string;
  lov_value_seq: number;
  lov_field1_value: string | null;
  lov_field2_value: string | null;
  lov_field3_value: string | null;
  created_user: string | null;
  created_date: string | null;
  modified_user: string | null;
  modified_date: string | null;
  deleted_user: string | null;
  deleted_date: string | null;
  active: string;
  lovList: any | null;
}

export class LovPaymentMethodItem {
  private readonly lov_type: string;
  private readonly lov_code: string;
  private readonly lov_value: string;
  private readonly lov_shrt_desc: string;
  private readonly lov_value_seq: number;
  private readonly lov_field1_value: string | null;
  private readonly lov_field2_value: string | null;
  private readonly lov_field3_value: string | null;
  private readonly created_user: string | null;
  private readonly created_date: string | null;
  private readonly modified_user: string | null;
  private readonly modified_date: string | null;
  private readonly deleted_user: string | null;
  private readonly deleted_date: string | null;
  private readonly active: string;
  private readonly lovList: any | null;

  constructor(props: ILovPaymentMethodDetails) {
    this.lov_type = props.lov_type;
    this.lov_code = props.lov_code;
    this.lov_value = props.lov_value;
    this.lov_shrt_desc = props.lov_shrt_desc;
    this.lov_value_seq = props.lov_value_seq;
    this.lov_field1_value = props.lov_field1_value;
    this.lov_field2_value = props.lov_field2_value;
    this.lov_field3_value = props.lov_field3_value;
    this.created_user = props.created_user;
    this.created_date = props.created_date;
    this.modified_user = props.modified_user;
    this.modified_date = props.modified_date;
    this.deleted_user = props.deleted_user;
    this.deleted_date = props.deleted_date;
    this.active = props.active;
    this.lovList = props.lovList;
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
  public get LovValueSeq(): number {
    return this.lov_value_seq;
  }
  public get LovField1Value(): string | null {
    return this.lov_field1_value;
  }
  public get LovField2Value(): string | null {
    return this.lov_field2_value;
  }
  public get LovField3Value(): string | null {
    return this.lov_field3_value;
  }
  public get CreatedUser(): string | null {
    return this.created_user;
  }
  public get CreatedDate(): string | null {
    return this.created_date;
  }
  public get ModifiedUser(): string | null {
    return this.modified_user;
  }
  public get ModifiedDate(): string | null {
    return this.modified_date;
  }
  public get DeletedUser(): string | null {
    return this.deleted_user;
  }
  public get DeletedDate(): string | null {
    return this.deleted_date;
  }
  public get Active(): string {
    return this.active;
  }
  public get LovList(): any | null {
    return this.lovList;
  }
}

export class LovPaymentMethodResponse {
  private readonly lovPaymentMethodList: LovPaymentMethodItem[];

  constructor(data: any[]) {
    this.lovPaymentMethodList =
      data
        .find(item => item.Key === 'Table0')
        ?.Value?.map(
          (item: ILovPaymentMethodDetails) => new LovPaymentMethodItem(item),
        ) || [];
  }

  public get LovPaymentMethodList(): LovPaymentMethodItem[] {
    return this.lovPaymentMethodList;
  }
}
