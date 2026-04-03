export interface IBasicInfo {
  person: string;
  mobileNumber: string;
  dob: string;
  dstId: number;
}

export const initialBasicInfo: IBasicInfo = {
  person: '',
  mobileNumber: '',
  dob: '',
  dstId: 0,
};

export interface IBankInfo {
  ifscCode: string;
  bankName: string;
  branchName: string;
  accountNo: string;
  confirmAccountNo: string;
  accountType: string;
  image: string;
}

export const initialBankInfo: IBankInfo = {
  ifscCode: '',
  bankName: '',
  branchName: '',
  accountNo: '',
  confirmAccountNo: '',
  accountType: '',
  image: '',
};

export interface IDProofInfo {
  // aadharCard: string;
  // voterCard: string;
  // panCard: string;
  // passport: string;
  // drivingLicense: string;
  docId: string;
  docNumber: string;
  image: string;
  file: string;
}

export const initialIDProofInfo: IDProofInfo = {
  // aadharCard: '',
  // voterCard: '',
  // panCard: '',
  // passport: '',
  // drivingLicense: '',

  docId: '',

  docNumber: '',
  image: '',
  file: '',
};
