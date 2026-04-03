import {IXpLovItem} from '../../../domain/entities/XpLeadEntry/XpLeadLovLists.entities';
export interface initialBasicInfo {
  salutation: string;
  leadSource: string;
  firstName: string;
  lastName: string;
  mobileNumber: string;
  pinCode: string;
  city: string;
  state: string;
  otherLocality: string;
  selectedLanguage: string;
  email: string;
  isPinCodeValidated?: boolean;
}
export const initialBasicInfo: initialBasicInfo = {
  salutation: '',
  leadSource: '',
  firstName: '',
  lastName: '',
  mobileNumber: '',
  pinCode: '',
  city: '',
  state: '',
  otherLocality: '',
  selectedLanguage: '',
  email: '',
  isPinCodeValidated: false,
};
export interface initialAddressDetails {
  residentialAddress: string;
  streetAddress: string;
  landmark: string;
  lookingFor: string;
}
export const initialAddressDetails: initialAddressDetails = {
  residentialAddress: '',
  streetAddress: '',
  landmark: '',
  lookingFor: '',
};
export interface initialRequirements {
  int_ext_type: string;
  carpetArea: string;
  noOfRooms: string;
  noOfFloors: string;
  paintingType: string;
  typeOfSite: string;
  promoCode: string;
}
export const initialRequirements: initialRequirements = {
  int_ext_type: '',
  carpetArea: '',
  noOfRooms: '',
  noOfFloors: '',
  paintingType: '',
  typeOfSite: '',
  promoCode: '',
};
export interface IFinalSubmit {
  painter: ISelectedPainter;
}

export interface ISelectedPainter {
  painterName: string;
  painterCode: string;
}

export const initialSelectedPainter: ISelectedPainter = {
  painterName: '',
  painterCode: '',
};

export const initialFinalSubmit: IFinalSubmit = {
  painter: initialSelectedPainter,
};

// Form data interface for react-hook-form
export interface IBasicFormData {
  salutation: string;
  leadSource: string;
  firstName: string;
  lastName: string;
  mobileNumber: string;
  pinCode: string;
  city: string;
  state: string;
  otherLocality: string;
  selectedLanguage: string;
  email: string;
}

export const InitialBasicFormData: IBasicFormData = {
  salutation: '',
  leadSource: '',
  firstName: '',
  lastName: '',
  mobileNumber: '',
  pinCode: '',
  city: '',
  state: '',
  otherLocality: '',
  selectedLanguage: '',
  email: '',
};

// Form data interface for Address Details react-hook-form
export interface IAddressFormData {
  residentialAddress: string;
  streetAddress: string;
  landmark: string;
  lookingFor: string;
}

export const InitialAddressFormData: IAddressFormData = {
  residentialAddress: '',
  streetAddress: '',
  landmark: '',
  lookingFor: '',
};

// Form data interface for Requirements react-hook-form
export interface IRequirementsFormData {
  int_ext_type: string;
  carpetArea: string;
  noOfRooms: string;
  noOfFloors: string;
  paintingType: string;
  typeOfSite: string;
  promoCode: string;
}

export const InitialRequirementsFormData: IRequirementsFormData = {
  int_ext_type: '',
  carpetArea: '',
  noOfRooms: '',
  noOfFloors: '',
  paintingType: '',
  typeOfSite: '',
  promoCode: '',
};

export interface ILovData {
  salutationList: IXpLovItem[];
  leadCategoryList: IXpLovItem[];
  languageList: IXpLovItem[];
  paintingCategoryList: IXpLovItem[];
  RoomTypeList: IXpLovItem[];
  FloorTypeList: IXpLovItem[];
  PaintingTypeList: IXpLovItem[];
  IntExtList: IXpLovItem[];
  SiteTypeList: IXpLovItem[];
}

export const initialLovData: ILovData = {
  salutationList: [],
  leadCategoryList: [],
  languageList: [],
  paintingCategoryList: [],
  RoomTypeList: [],
  FloorTypeList: [],
  PaintingTypeList: [],
  IntExtList: [],
  SiteTypeList: [],
};
