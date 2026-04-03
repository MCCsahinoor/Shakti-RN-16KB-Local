export interface IDeliveryLocationRepository {
  GetDealerWiseBillToList(): Promise<any>;
  GetAddressDetailsAgainstBillTo(
    params: IGetAddressDetailsAgainstBillToParams,
  ): Promise<any>;
  GetStateMasterList(): Promise<any>;
  GetVirtualOrgList(params: IGetVirtualOrgListParams): Promise<any>;
  InsertDealerDeliveryLocationAddressDetails_Vr1(
    params: IInsertDealerDeliveryLocationAddressDetails_Vr1Params,
  ): Promise<any>;
  DeleteDealerDeliveryLocation(
    params: IDeleteDealerDeliveryLocationParams,
  ): Promise<any>;
}

export interface IGetAddressDetailsAgainstBillToParams {
  BillToCode: string;
}

export interface IGetVirtualOrgListParams {
  OrgCode: string;
}

export interface IInsertDealerDeliveryLocationAddressDetails_Vr1Params {
  jsonstr: any;
}

export interface IDeleteDealerDeliveryLocationParams {
  DdlId: string;
}

export interface IDeliveryLocationInsertFormData {
  name: string;
  city: string;
  address1: string;
  address2: string;
  pin_code: string;
  selected_state_code: string;
  panNotAvailable: boolean;
  pan: string;
  gstinUnregistered: boolean;
  gstin: string;
  virtualOrgs: {vo_org_code: string; org_name: string; isChecked: boolean}[];
}

export const InitialDeliveryLocationInsertFormData: IDeliveryLocationInsertFormData =
  {
    name: '',
    city: '',
    address1: '',
    address2: '',
    pin_code: '',
    selected_state_code: '',
    panNotAvailable: true,
    pan: '',
    gstinUnregistered: true,
    gstin: '',
    virtualOrgs: [],
  };
