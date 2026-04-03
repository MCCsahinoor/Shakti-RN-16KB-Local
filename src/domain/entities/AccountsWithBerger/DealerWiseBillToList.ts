export interface IDealerWiseBillItem {
  org_code: string;
  org_name: string;
  dlr_dealer_code: string;
  dlr_dealer_name: string;
  dlr_bill_to: string;
  CustometType: string;
  LegacyName: string;
  AddressCount: string;
}

export interface DealerWiseBillResponse {
  UserValid: {ValidUserYN: string};
  NoOfRecord: number;
  Ds: Array<{Value: Array<IDealerWiseBillItem>}>;
}

export interface DealerWiseBillResult {
  result: IDealerWiseBillItem[];
  isValid: boolean;
}

export class DealerWiseBillToList implements IDealerWiseBillItem {
  org_code: string = '';
  org_name: string = '';
  dlr_dealer_code: string = '';
  dlr_dealer_name: string = '';
  dlr_bill_to: string = '';
  CustometType: string = '';
  LegacyName: string = '';
  AddressCount: string = '';

  constructor(data: Partial<IDealerWiseBillItem>) {
    Object.assign(this, {
      ...data,
    });
  }

  static processResponse(
    response: DealerWiseBillResponse,
  ): DealerWiseBillResult {
    if (
      !response?.UserValid?.ValidUserYN ||
      response.UserValid.ValidUserYN !== 'Y' ||
      response.NoOfRecord <= 0
    ) {
      return {result: [], isValid: false};
    }
    return {
      result: response.Ds[0].Value,
      isValid: response.UserValid.ValidUserYN === 'Y',
    };
  }
}
