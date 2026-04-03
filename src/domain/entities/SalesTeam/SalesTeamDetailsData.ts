export interface SalesTeamIdBaicInformationProps {
  dst_id: string;
  dst_staff_name: string;
  dst_mobile: string;
  dst_dob: string;
  dst_bank_name: string;
  dst_branch_name: string;
  dst_ifsc_code: string;
  dst_acc_no: string;
  dst_acc_type: string;
  dst_acc_img_path: string;
}

export class SalesTeamIdBaicInformation {
  private readonly dst_id: string;
  private readonly dst_staff_name: string;
  private readonly dst_mobile: string;
  private readonly dst_dob: string;
  private readonly dst_bank_name: string;
  private readonly dst_branch_name: string;
  private readonly dst_ifsc_code: string;
  private readonly dst_acc_no: string;
  private readonly dst_acc_type: string;
  private readonly dst_acc_img_path: string;

  constructor(props: SalesTeamIdBaicInformationProps) {
    this.dst_id = props.dst_id;
    this.dst_staff_name = props.dst_staff_name;
    this.dst_mobile = props.dst_mobile;
    this.dst_dob = props.dst_dob;
    this.dst_bank_name = props.dst_bank_name;
    this.dst_branch_name = props.dst_branch_name;
    this.dst_ifsc_code = props.dst_ifsc_code;
    this.dst_acc_no = props.dst_acc_no;
    this.dst_acc_type = props.dst_acc_type;
    this.dst_acc_img_path = props.dst_acc_img_path;
  }

  public get dstId(): string {
    return this.dst_id;
  }

  public get dstStaffName(): string {
    return this.dst_staff_name;
  }

  public get dstMobile(): string {
    return this.dst_mobile;
  }

  public get dstDob(): string {
    return this.dst_dob;
  }

  public get dstBankName(): string {
    return this.dst_bank_name;
  }

  public get dstBranchName(): string {
    return this.dst_branch_name;
  }
  public get dstIfscCode(): string {
    return this.dst_ifsc_code;
  }

  public get dstAccNo(): string {
    return this.dst_acc_no;
  }

  public get dstAccType(): string {
    return this.dst_acc_type;
  }

  public get dstAccImgPath(): string {
    return this.dst_acc_img_path;
  }
}

export interface SalesTeamIdProofListData {
  doc_id: string;
  doc_desc: string;
  lov_value_seq: string;
  std_doc_unique_no: string;
  doc_path: string;
  web_path: string;
}

export class SalesTeamIdProofList {
  private readonly doc_id: string;
  private readonly doc_desc: string;
  private readonly lov_value_seq: string;
  private readonly std_doc_unique_no: string;
  private readonly doc_path: string;
  private readonly web_path: string;

  constructor(props: SalesTeamIdProofListData) {
    this.doc_id = props.doc_id;
    this.doc_desc = props.doc_desc;
    this.lov_value_seq = props.lov_value_seq;
    this.std_doc_unique_no = props.std_doc_unique_no;
    this.doc_path = props.doc_path;
    this.web_path = props.web_path;
  }

  public get docId(): string {
    return this.doc_id;
  }

  public get docDesc(): string {
    return this.doc_desc;
  }

  public get lovSeq(): string {
    return this.lov_value_seq;
  }

  public get docUniqueNo(): string {
    return this.std_doc_unique_no;
  }

  public get docPath(): string {
    return this.doc_path;
  }

  public get webPath(): string {
    return this.web_path;
  }
}

export interface SalesTeamAccountTypeData {
  lov_code: string;
  lov_value: string;
  lov_value_seq: string;
}

export class SalesTeamAccountType {
  private readonly lov_code: string;
  private readonly lov_value: string;
  private readonly lov_value_seq: string;

  constructor(props: SalesTeamAccountTypeData) {
    this.lov_code = props.lov_code;
    this.lov_value = props.lov_value;
    this.lov_value_seq = props.lov_value_seq;
  }

  public get lovCode(): string {
    return this.lov_code;
  }

  public get lovValue(): string {
    return this.lov_value;
  }

  public get lovSeq(): string {
    return this.lov_value_seq;
  }
}
