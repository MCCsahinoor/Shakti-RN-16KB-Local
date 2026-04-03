export interface KycFormDataProps {
  dealer_name: string;
  shop_address: string;
  owner_name: string;
  owner_mobile: string;
  alternate_mobile: string;
  email_id: string;
  ifsc_code: string;
  bank_name: string;
  branch_name: string;
  ac_no: string;
  ac_img: string;
  whatsapp_mobile: string;
  ac_type: string;
  shop_address2: string;
  shop_city: string;
  shop_state_code: string;
  shop_pin: string;
  aadhaar_yn: string;
  pan_yn: string;
  review_remarks: string;
  submit_yn: string;
  kyc_status: string;
  dealer_code: string;
}

export class KycFormData {
  private readonly dealer_name: string;
  private readonly shop_address: string;
  private readonly owner_name: string;
  private readonly owner_mobile: string;
  private readonly alternate_mobile: string;
  private readonly email_id: string;
  private readonly ifsc_code: string;
  private readonly bank_name: string;
  private readonly branch_name: string;
  private readonly ac_no: string;
  private readonly ac_img: string;
  private readonly ac_type: string;
  private readonly shop_address2: string;
  private readonly shop_city: string;
  private readonly shop_state_code: string;
  private readonly shop_pin: string;
  private readonly aadhaar_yn: string;
  private readonly pan_yn: string;
  private readonly review_remarks: string;
  private readonly submit_yn: string;
  private readonly kyc_status: string;
  private readonly dealer_code: string;

  constructor(props: KycFormDataProps) {
    this.dealer_name = props.dealer_name;
    this.shop_address = props.shop_address;
    this.owner_name = props.owner_name;
    this.owner_mobile = props.owner_mobile;
    this.alternate_mobile = props.alternate_mobile;
    this.email_id = props.email_id;
    this.ifsc_code = props.ifsc_code;
    this.bank_name = props.bank_name;
    this.branch_name = props.branch_name;
    this.ac_no = props.ac_no;
    this.ac_img = props.ac_img;
    this.ac_type = props.ac_type;
    this.shop_address2 = props.shop_address2;
    this.shop_city = props.shop_city;
    this.shop_state_code = props.shop_state_code;
    this.shop_pin = props.shop_pin;
    this.aadhaar_yn = props.aadhaar_yn;
    this.pan_yn = props.pan_yn;
    this.review_remarks = props.review_remarks;
    this.submit_yn = props.submit_yn;
    this.kyc_status = props.kyc_status;
    this.dealer_code = props.dealer_code;
  }

  public get DealerName(): string {
    return this.dealer_name;
  }

  public get ShopAddress(): string {
    return this.shop_address;
  }
  public get OwnerName(): string {
    return this.owner_name;
  }
  public get OwnerMobile(): string {
    return this.owner_mobile;
  }
  public get AlternateMobile(): string {
    return this.alternate_mobile;
  }
  public get EmailId(): string {
    return this.email_id;
  }
  public get IfscCode(): string {
    return this.ifsc_code;
  }
  public get BankName(): string {
    return this.bank_name;
  }
  public get Branch_name(): string {
    return this.branch_name;
  }
  public get AcNo(): string {
    return this.ac_no;
  }
  public get AcImg(): string {
    return this.ac_img;
  }
  public get AcType(): string {
    return this.ac_type;
  }
  public get ShopAddress2(): string {
    return this.shop_address2;
  }
  public get ShopCity(): string {
    return this.shop_city;
  }
  public get ShopStateCode(): string {
    return this.shop_state_code;
  }
  public get ShopPin(): string {
    return this.shop_pin;
  }
  public get AadhaarYn(): string {
    return this.aadhaar_yn;
  }
  public get PanYn(): string {
    return this.pan_yn;
  }
  public get ReviewRemarks(): string {
    return this.review_remarks;
  }
  public get SubmitYn(): string {
    return this.submit_yn;
  }
  public get KycStatus(): string {
    return this.kyc_status;
  }
  public get DealerCode(): string {
    return this.dealer_code;
  }
}

export interface KycIdProofDataProps {
  doc_id: string;
  doc_desc: string;
  lov_value_seq: string;
  d_doc_unique_no: string;
  doc_unique_no: string;
  doc_path: string;
  web_path: string;
  otp_yn: string;
}

export class KycIdProofData {
  private readonly doc_id: string;
  private readonly doc_desc: string;
  private readonly lov_value_seq: string;
  private readonly d_doc_unique_no: string;
  private readonly doc_unique_no: string;
  private readonly doc_path: string;
  private readonly web_path: string;
  private readonly otp_yn: string;

  constructor(props: KycIdProofDataProps) {
    this.doc_id = props.doc_id;
    this.doc_desc = props.doc_desc;
    this.lov_value_seq = props.lov_value_seq;
    this.d_doc_unique_no = props.d_doc_unique_no;
    this.doc_unique_no = props.doc_unique_no;
    this.doc_path = props.doc_path;
    this.web_path = props.web_path;
    this.otp_yn = props.otp_yn;
  }

  public get DocId(): string {
    return this.doc_id;
  }

  public get DocDesc(): string {
    return this.doc_desc;
  }

  public get DocLovValue(): string {
    return this.lov_value_seq;
  }
  public get DocDUniqueNo(): string {
    return this.d_doc_unique_no;
  }
  public get DocUniqueNo(): string {
    return this.doc_unique_no;
  }
  public get DocPath(): string {
    return this.doc_path;
  }
  public get DocWebPath(): string {
    return this.web_path;
  }
  public get DocOtp(): string {
    return this.otp_yn;
  }
}
