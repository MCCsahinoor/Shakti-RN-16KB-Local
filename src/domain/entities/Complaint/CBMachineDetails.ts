export interface IBookingDetails {
  bk_booking_id: number;
  bk_installed_on: string;
  bk_sub_dealer_name: string;
  bk_instln_location: string;
  bk_contact_person: string;
  bk_contact_nos: string;
  dealer_code: string | null;
  dealer_name: string | null;
  depot_code: string | null;
  depot_name: string | null;
  amc_status: string | null;
}

export interface IComplaintType {
  insd_company: string;
  itm_accs_type: string;
  itm_item_name: string;
  insd_model: string;
  insd_machine_srlno: string;
}

export interface IComplaintSubType {
  lov_code: string;
  lov_value: string;
  lov_field1_value: string;
}

export interface CBMachineDetailsResponse {
  UserValid: {ValidUserYN: string};
  NoOfRecord: number;
  Ds: Array<{
    Key: string;
    Value: Array<IBookingDetails | IComplaintType | IComplaintSubType | any>;
  }>;
}

export interface CBMachineDetailsResult {
  bookingDetails: IBookingDetails[];
  complaintTypes: IComplaintType[];
  complaintSubTypes: IComplaintSubType[];
  onlyTypes: any[];
  isValid: boolean;
}

export class CBMachineDetails implements IBookingDetails {
  bk_booking_id: number = 0;
  bk_installed_on: string = '';
  bk_sub_dealer_name: string = '';
  bk_instln_location: string = '';
  bk_contact_person: string = '';
  bk_contact_nos: string = '';
  dealer_code: string | null = null;
  dealer_name: string | null = null;
  depot_code: string | null = null;
  depot_name: string | null = null;
  amc_status: string | null = null;

  constructor(data: Partial<IBookingDetails>) {
    Object.assign(this, {
      ...data,
    });
  }

  static processResponse(
    response: CBMachineDetailsResponse,
  ): CBMachineDetailsResult {
    if (
      !response?.UserValid?.ValidUserYN ||
      response.UserValid.ValidUserYN !== 'Y' ||
      response.NoOfRecord <= 0
    ) {
      return {
        bookingDetails: [],
        complaintTypes: [],
        complaintSubTypes: [],
        onlyTypes: [],
        isValid: false,
      };
    }

    const bookingDetails =
      (response.Ds.find(ds => ds.Key === 'Tabel0')
        ?.Value as IBookingDetails[]) || [];
    const complaintTypes =
      (response.Ds.find(ds => ds.Key === 'Tabel1')
        ?.Value as IComplaintType[]) || [];
    const complaintSubTypes =
      (response.Ds.find(ds => ds.Key === 'Tabel2')
        ?.Value as IComplaintSubType[]) || [];
    const onlyTypes =
      (response.Ds.find(ds => ds.Key === 'Tabel3')?.Value as any[]) || [];

    return {
      bookingDetails,
      complaintTypes,
      complaintSubTypes,
      onlyTypes,
      isValid: response.UserValid.ValidUserYN === 'Y',
    };
  }
}
