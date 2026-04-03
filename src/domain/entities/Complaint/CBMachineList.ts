export interface ICBMachineList {
  bk_booking_id: number;
  bk_installed_on: string;
  bk_sub_dealer_name: string;
  bk_instln_location: string;
  bk_contact_person: string;
  bk_contact_nos: string;
  dealer_code: string;
  dealer_name: string;
  depot_code: string;
  depot_name: string;
  amc_status: string;
}

export interface CBMachineListResponse {
  UserValid: {ValidUserYN: string};
  NoOfRecord: number;
  Ds: Array<{Value: Array<ICBMachineList>}>;
}

export interface CBMachineListResult {
  result: ICBMachineList[];
  isValid: boolean;
}

export class CBMachineList implements ICBMachineList {
  bk_booking_id: number = 0;
  bk_installed_on: string = '';
  bk_sub_dealer_name: string = '';
  bk_instln_location: string = '';
  bk_contact_person: string = '';
  bk_contact_nos: string = '';
  dealer_code: string = '';
  dealer_name: string = '';
  depot_code: string = '';
  depot_name: string = '';
  amc_status: string = '';

  constructor(data: Partial<ICBMachineList>) {
    Object.assign(this, {
      ...data,
    });
  }

  static processResponse(response: CBMachineListResponse): CBMachineListResult {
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
