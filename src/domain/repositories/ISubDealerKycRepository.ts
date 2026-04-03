import {
  KycFormData,
  KycIdProofData,
} from '../entities/SubDealerKyc/KycFormData';

export interface I_SubDealerKyc_Request {
  UserId: string;
  //   PainterCode: string;
}
export interface I_SubDealerKycaadharDetails_Request {
  UserId: string;
  UUID: string;
  Token: string;
  DlrType: string;
}
export interface I_KycForm_Request {
  UserId: string;
}

// export interface I_SubDealer_Submit_Request {
//   JsonData: any;
//   UserId: String;
//   UUID: string;
//   token: string;
//   // JsonDocs: any;
// }

export interface IKycFormData {
  NoOfRecord: number;
  Msg: string;
  ValidUserYN: string;
  KycFormUserData: KycFormData[];
  KycFormIdProofData: KycIdProofData[];
}
export interface I_AadharValidate_Request {
  aadhaar_no: string;
}
export interface I_Otp_Validation {
  otp: string;
  client_id: string;
}
export interface I_PanValidate_Request {
  panNo: string;
}

export interface I_KycSubmitPayload {
  acc_code: string;
  shop_name: string;
  shop_address: string;
  owner_name: string;
  owner_mobile: string;
  alternate_mobile: string;
  email_id: string;
  whatsapp_mobile: string;
  bank_name: string;
  branch_name: string;
  ifsc_code: string;
  ac_type: string;
  ac_no: string;
  ac_img_file: any;
  shop_address2: string;
  shop_city: string;
  shop_pin: string;
  shop_state_code: string;
  aadhaar_yn: 'Y' | 'N';
  pan_yn: 'Y' | 'N';
  kyc_status: string;
  [key: string]: any; // For dynamic doc_details[index][field] properties
  aadhar_unique_id: string;
  dealer_type: string
}

export interface I_FormDataField {
  name: string;
  data: string;
}

export interface I_FormDataFile {
  name: string;
  filename: string;
  type: string;
  data: any;
}

export type I_FormDataItem = I_FormDataField | I_FormDataFile;

export interface ISubDealerKycRepository {
  getStateList(): Promise<any>;
  getKycForm(data: I_KycForm_Request): Promise<any>;
  SubDealerKycSubmit(formData: I_FormDataItem[]): Promise<any>;
  getAadharRequest(data: I_AadharValidate_Request): Promise<any>;
  getOtpValidation(data: I_Otp_Validation): Promise<any>;
  getPanRequest(data: I_PanValidate_Request): Promise<any>;
  getSubDealerKycAadharDetails(data: I_SubDealerKycaadharDetails_Request): Promise<any>;
}
