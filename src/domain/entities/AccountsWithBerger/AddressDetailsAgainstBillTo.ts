export interface IDealerInfo {
  org_code: string;
  org_name: string;
  dlr_dealer_code: string;
  dlr_dealer_name: string;
  dlr_bill_to: string;
  CustometType: string;
  LegacyName: string;
  AddressCount: string;
  dlr_sbl: string;
}

export interface IBillToAddress {
  ddl_id: string;
  ddl_org_code: string;
  ddl_name: string;
  ddl_city: string;
  ddl_address_1: string;
  ddl_address_2: string;
  ddl_pincode: string;
  state_name: string;
  PAN: string;
  GSTIN: string;
  ddl_approval_status: string;
  virtual_org: string;
}

export interface AddressDetailsResponse {
  UserValid: {ValidUserYN: string};
  NoOfRecord: number;
  Ds: Array<{
    Key: string;
    Value: Array<IDealerInfo | IBillToAddress | any>;
  }>;
}

export interface AddressDetailsResult {
  dealerInfo: IDealerInfo[];
  billToAddresses: IBillToAddress[];
  isValid: boolean;
}

export class AddressDetailsAgainstBillTo {
  static processResponse(
    response: AddressDetailsResponse,
  ): AddressDetailsResult {
    if (
      !response?.UserValid?.ValidUserYN ||
      response.UserValid.ValidUserYN !== 'Y' ||
      response.NoOfRecord <= 0
    ) {
      return {
        dealerInfo: [],
        billToAddresses: [],
        isValid: false,
      };
    }

    const dealerInfo =
      (response.Ds.find(ds => ds.Key === 'Tabel0')?.Value as IDealerInfo[]) ||
      [];
    const billToAddresses =
      (response.Ds.find(ds => ds.Key === 'Table1')
        ?.Value as IBillToAddress[]) || [];

    return {
      dealerInfo,
      billToAddresses,
      isValid: response.UserValid.ValidUserYN === 'Y',
    };
  }
}
