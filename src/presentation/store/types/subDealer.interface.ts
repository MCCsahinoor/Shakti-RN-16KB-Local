import {KeyboardTypeOptions} from 'react-native';

export interface ISubDealerBasicInfo {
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
  submitYN?: string;
}

export const initialSubDealerBasicInfo: ISubDealerBasicInfo = {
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
  submitYN: '',
};

export interface ISubDealerBankInfo {
  ifscCode: string;
  bankName: string;
  branchName: string;
  accountNo: string;
  confirmAccountNo: string;
  accountType: string;
  image: string;
  binaryFile?: any; // Binary file object for API calls
}

export const initialSubDealerBankInfo: ISubDealerBankInfo = {
  ifscCode: '',
  bankName: '',
  branchName: '',
  accountNo: '',
  confirmAccountNo: '',
  image: '',
  accountType: '',
  binaryFile: null,
};

export interface ISubDealerIDProofInfo {
  docId: string;
  docDesc: string;
  docNumber: string;
  image: string;
  file: any;
  aadharAvailable: boolean;
  panAvailable: boolean;
}

export const initialSubDealerIDProofInfo: ISubDealerIDProofInfo[] = [];

export interface IIDFormData {
  aadharCard: string;
  voterCard: string;
  panCard: string;
  passport: string;
  drivingLicense: string;
}

export const InitialIDFormData: IIDFormData = {
  aadharCard: '',
  voterCard: '',
  panCard: '',
  passport: '',
  drivingLicense: '',
};

export interface IBasicFormData {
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

export const InitialBasicFormData: IBasicFormData = {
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

export interface IBankFormData {
  ifscCode: string;
  bankName: string;
  branchName: string;
  accountNo: string;
  confirmAccountNo: string;
  image: string;
}
export interface IBankFormField {
  name: keyof IBankFormData;
  label: string;
  required: boolean;
  readOnly?: boolean;
  keyboardType?: KeyboardTypeOptions;
}

export const InitialBankFormData: IBankFormData = {
  ifscCode: '',
  bankName: '',
  branchName: '',
  accountNo: '',
  confirmAccountNo: '',
  image: '',
};
