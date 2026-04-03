export interface ICCDistMappingRepository {
  MappingGetDepot(params: ICCDistMappingGetDepotParams): Promise<any>;
  MappingInsertUpdate(params: ICCDistMappingInsertUpdateParams): Promise<any>;
  MappingGetDetail(params: ICCDistMappingGetDetailParams): Promise<any>;
  AppAccessUpdate(params: ICCDistMappingAppAccessUpdateParams): Promise<any>;
  ResendCredentials(
    params: ICCDistMappingResendCredentialsParams,
  ): Promise<any>;
  SubDealerDeactivate(
    params: ICCDistMappingSubDealerDeactivateParams,
  ): Promise<any>;
}

export interface ICCDistMappingGetDepotParams {
  DealerCode: string;
}

export interface ICCDistMappingInsertUpdateParams {
  Id: string;
  DistCode: string;
  Name: string;
  Address1: string;
  Address2: string;
  Pin: string;
  ContactPerson: string;
  ContactNo: string;
  Email: string;
  State: string;
  Gstin: string;
  GstinYN: string;
  Location: string;
  Pan: string;
  Depot: string;
  BeatId: string;
}

export interface ICCDistMappingGetDetailParams {
  Id: number;
}

export interface ICCDistMappingEntryFormData {
  depot: string;
  name: string;
  address1: string;
  address2: string;
  pin: string;
  contactPerson: string;
  tel: string;
  email: string;
  state: string;
  gstin_yn: string;
  gstin: string;
  location: string;
  panNo: string;
}
export const initialFormData: ICCDistMappingEntryFormData = {
  depot: '',
  name: '',
  address1: '',
  address2: '',
  pin: '',
  contactPerson: '',
  tel: '',
  email: '',
  state: '',
  gstin_yn: '',
  gstin: '',
  location: '',
  panNo: '',
};
export interface ICCDistMappingAppAccessUpdateParams {
  Id: string;
}
export interface ICCDistMappingResendCredentialsParams {
  Id: string;
}
export interface ICCDistMappingSubDealerDeactivateParams {
  sd_id: string;
  active_yn: string;
}
