export interface IOrderStatusItem {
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

export class OrderStatusItem {
  private readonly lov_type: string = '';
  private readonly lov_code: string = '';
  private readonly lov_value: string = '';
  private readonly lov_shrt_desc: string = '';
  private readonly lov_value_seq: number = 0;
  private readonly lov_field1_value: string | null = null;
  private readonly lov_field2_value: string | null = null;
  private readonly lov_field3_value: string | null = null;
  private readonly created_user: string | null = null;
  private readonly created_date: string | null = null;
  private readonly modified_user: string | null = null;
  private readonly modified_date: string | null = null;
  private readonly deleted_user: string | null = null;
  private readonly deleted_date: string | null = null;
  private readonly active: string = 'Y';
  private readonly lovList: any | null = null;

  constructor(data: Partial<IOrderStatusItem>) {
    this.lov_type = data.lov_type ?? '';
    this.lov_code = data.lov_code ?? '';
    this.lov_value = data.lov_value ?? '';
    this.lov_shrt_desc = data.lov_shrt_desc ?? '';
    this.lov_value_seq = data.lov_value_seq ?? 0;
    this.lov_field1_value = data.lov_field1_value ?? null;
    this.lov_field2_value = data.lov_field2_value ?? null;
    this.lov_field3_value = data.lov_field3_value ?? null;
    this.created_user = data.created_user ?? null;
    this.created_date = data.created_date ?? null;
    this.modified_user = data.modified_user ?? null;
    this.modified_date = data.modified_date ?? null;
    this.deleted_user = data.deleted_user ?? null;
    this.deleted_date = data.deleted_date ?? null;
    this.active = data.active ?? 'Y';
    this.lovList = data.lovList ?? null;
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
  public get LovShortDesc(): string {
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

export class OrderStatusResponse {
  private readonly orderStatusList: OrderStatusItem[];

  constructor(data: any[]) {
    this.orderStatusList =
      data
        .find(item => item.Key === 'Table0')
        ?.Value?.map((item: IOrderStatusItem) => new OrderStatusItem(item)) ||
      [];
  }

  public get OrderStatusList(): OrderStatusItem[] {
    return this.orderStatusList;
  }
}
