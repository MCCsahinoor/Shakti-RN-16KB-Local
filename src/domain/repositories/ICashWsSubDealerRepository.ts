import {
  KycFormData,
  KycIdProofData,
} from '../entities/SubDealerKyc/KycFormData';

export interface I_Cash_Ws_KycForm_Request {
  UserId: string;
}

export interface I_CashWs_AadharValidate_Request {
  aadhaar_no: string;
}
export interface I_CashWs_Otp_Validation {
  otp: string;
  client_id: string;
}

export interface I_CashWs_KycForm_Reject {
  UserId: string;
  status: string;
}

export interface I_CashWs_KycSubmitPayload {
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
  // ac_img: any;
  dealer_type: string;
  aadhar_unique_id: string;
  shop_address2: string;
  shop_city: string;
  shop_pin: string;
  shop_state_code: string;
  aadhaar_yn: 'Y' | 'N';
  pan_yn: 'Y' | 'N';
  kyc_status: string;
  [key: string]: any; // For dynamic doc_details[index][field] properties
}

export interface I_CashWs_FormDataField {
  name: string;
  data: string;
}

export interface I_CashWs_FormDataFile {
  name: string;
  filename: string;
  type: string;
  data: any;
}

export interface IKycFormData {
  NoOfRecord: number;
  Msg: string;
  ValidUserYN: string;
  KycFormUserData: KycFormData[];
  KycFormIdProofData: KycIdProofData[];
}

export type I_CashWs_FormDataItem =
  // |
  I_CashWs_FormDataField | I_CashWs_FormDataFile;

export interface ICashWsSubDealerKycRepository {
  getCashWsKycForm(data: I_Cash_Ws_KycForm_Request): Promise<any>;
  getCashWsAadharRequest(data: I_CashWs_AadharValidate_Request): Promise<any>;
  getCashWsOtpValidation(data: I_CashWs_Otp_Validation): Promise<any>;
  CashWsSubDealerKycSubmit(formData: I_CashWs_FormDataItem[]): Promise<any>;
  getKycFormReject(data: I_CashWs_KycForm_Reject): Promise<any>;
}
