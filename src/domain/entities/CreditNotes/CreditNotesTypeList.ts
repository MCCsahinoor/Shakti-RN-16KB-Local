export interface ICreditNotesTypeItem {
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

export interface CreditNotesTypeListResponse {
  UserValid: {ValidUserYN: string};
  NoOfRecord: number;
  Ds: Array<{Value: Array<ICreditNotesTypeItem>}>;
}

export interface CreditNotesTypeListResult {
  result: CreditNotesTypeList[];
  isValid: boolean;
}

export class CreditNotesTypeList {
  private readonly lovType: string;
  private readonly lovCode: string;
  private readonly lovValue: string;
  private readonly lovShortDesc: string;
  private readonly lovValueSeq: number;
  private readonly lovField1Value: string | null;
  private readonly lovField2Value: string | null;
  private readonly lovField3Value: string | null;
  private readonly createdUser: string | null;
  private readonly createdDate: string | null;
  private readonly modifiedUser: string | null;
  private readonly modifiedDate: string | null;
  private readonly deletedUser: string | null;
  private readonly deletedDate: string | null;
  private readonly active: string;
  private readonly lovList: any | null;

  constructor(data: ICreditNotesTypeItem) {
    this.lovType = data.lov_type ?? '';
    this.lovCode = data.lov_code ?? '';
    this.lovValue = data.lov_value ?? '';
    this.lovShortDesc = data.lov_shrt_desc ?? '';
    this.lovValueSeq = data.lov_value_seq ?? 0;
    this.lovField1Value = data.lov_field1_value ?? null;
    this.lovField2Value = data.lov_field2_value ?? null;
    this.lovField3Value = data.lov_field3_value ?? null;
    this.createdUser = data.created_user ?? null;
    this.createdDate = data.created_date ?? null;
    this.modifiedUser = data.modified_user ?? null;
    this.modifiedDate = data.modified_date ?? null;
    this.deletedUser = data.deleted_user ?? null;
    this.deletedDate = data.deleted_date ?? null;
    this.active = data.active ?? 'Y';
    this.lovList = data.lovList ?? null;
  }

  public get LovType(): string {
    return this.lovType;
  }

  public get LovCode(): string {
    return this.lovCode;
  }

  public get LovValue(): string {
    return this.lovValue;
  }

  public get LovShortDesc(): string {
    return this.lovShortDesc;
  }

  public get LovValueSeq(): number {
    return this.lovValueSeq;
  }

  public get LovField1Value(): string | null {
    return this.lovField1Value;
  }

  public get LovField2Value(): string | null {
    return this.lovField2Value;
  }

  public get LovField3Value(): string | null {
    return this.lovField3Value;
  }

  public get CreatedUser(): string | null {
    return this.createdUser;
  }

  public get CreatedDate(): string | null {
    return this.createdDate;
  }

  public get ModifiedUser(): string | null {
    return this.modifiedUser;
  }

  public get ModifiedDate(): string | null {
    return this.modifiedDate;
  }

  public get DeletedUser(): string | null {
    return this.deletedUser;
  }

  public get DeletedDate(): string | null {
    return this.deletedDate;
  }

  public get Active(): string {
    return this.active;
  }

  public get LovList(): any | null {
    return this.lovList;
  }
}
