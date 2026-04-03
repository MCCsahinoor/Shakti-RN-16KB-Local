import {KeyboardTypeOptions} from 'react-native';

export interface ICashWsSubDealerBasicInfo {
  shopName: string;
  shopAddress1: string;
  shopAddress2: string;
  city: string;
  state: any;
  pin: string;
  ownerName: string;
  mobileNo: string;
  alternateMobileNo: string;
  emailId: string;
  whatsappMobileNo: string;
  KycStatus: string;
}

export const initialCashWsSubDealerBasicInfo: ICashWsSubDealerBasicInfo = {
  shopName: '',
  shopAddress1: '',
  shopAddress2: '',
  city: '',
  state: '',
  pin: '',
  ownerName: '',
  mobileNo: '',
  alternateMobileNo: '',
  emailId: '',
  whatsappMobileNo: '',
  KycStatus: '',
};

export interface ICashWsSubDealerBankInfo {
  ifscCode: string;
  bankName: string;
  branchName: string;
  accountNo: string;
  confirmAccountNo: string;
  accountType: string;
  image: string;
  binaryFile?: any;
  // Binary file object for API calls
}

export const initialCashWsSubDealerBankInfo: ICashWsSubDealerBankInfo = {
  ifscCode: '',
  bankName: '',
  branchName: '',
  accountNo: '',
  confirmAccountNo: '',
  image: '',
  accountType: '',
  binaryFile: null,
};

export interface ICashWsSubDealerIDProofInfo {
  docId: string;
  docDesc: string;
  docNumber: string;
  image: string;
  file: any;
  aadharAvailable: boolean;
  panAvailable: boolean;
}

export const initialCashWsSubDealerIDProofInfo: ICashWsSubDealerIDProofInfo[] =
  [];

export interface ICashWsIDFormData {
  aadharCard: string;
  voterCard: string;
  panCard: string;
  passport: string;
  drivingLicense: string;
}

export const InitialCashWsIDFormData: ICashWsIDFormData = {
  aadharCard: '',
  voterCard: '',
  panCard: '',
  passport: '',
  drivingLicense: '',
};

export interface ICashWsBasicFormData {
  shopName: string;
  shopAddress1: string;
  shopAddress2: string | undefined;
  city: string;
  state: string;
  pin: string;
  ownerName: string;
  mobileNo: string;
  alternateMobileNo: string | null | undefined;
  emailId: string;
  whatsappMobileNo: string | null | undefined;
}

export const InitialCashWsBasicFormData: ICashWsBasicFormData = {
  shopName: '',
  shopAddress1: '',
  shopAddress2: '',
  city: '',
  state: '',
  pin: '',
  ownerName: '',
  mobileNo: '',
  alternateMobileNo: '',
  emailId: '',
  whatsappMobileNo: '',
};

export interface ICashWsBankFormData {
  ifscCode: string;
  bankName: string;
  branchName: string;
  accountNo: string;
  confirmAccountNo: string;
  image: string;
}
export interface ICashWsBankFormField {
  name: keyof ICashWsBankFormData;
  label: string;
  required: boolean;
  readOnly?: boolean;
  keyboardType?: KeyboardTypeOptions;
}

export const InitialCashWsBankFormData: ICashWsBankFormData = {
  ifscCode: '',
  bankName: '',
  branchName: '',
  accountNo: '',
  confirmAccountNo: '',
  image: '',
};
