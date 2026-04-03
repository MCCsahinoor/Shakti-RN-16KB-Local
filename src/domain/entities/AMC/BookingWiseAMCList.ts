export interface IBookingWiseAMCList {
  cam_amc_id: string;
  cur_fin_yr: string;
  cam_booking_id: string;
  depot_code: string;
  depot_name: string;
  dealer_code: string;
  dealer_name: string;
  cam_service_type: string;
  cam_club_benifit: string;
  cam_inv_amt: string;
  cam_dealer_confirm_yn: string;
  cam_dealer_confirm: string;
  bk_installed_date: string;
  installation_address: string;
  cam_fin_year: string;
  cam_amc_start_date: string;
  cam_amc_end_date: string;
  cam_dealer_confirmation_date: string;
  payable_amount: string;
  cam_tsi_confirmation: string;
  cam_tsi_confirmation_date: string;
  cam_dm_confirmation: string;
  cam_dm_confirmation_date: string;
  invd_value: string;
  inv_invoice_no: string;
  inv_invoice_dt: string;
  listAMCMstr: any;
  listAMCMstrV1: any;
}

export interface IAMCAmountDetails {
  proposed_amount: string;
  confirmed_amount: string;
  as_on_date: string;
}

export interface BookingWiseAMCListResponse {
  UserValid: {ValidUserYN: string};
  NoOfRecord: number;
  Ds: Array<{
    Key: string;
    Value: Array<IBookingWiseAMCList | IAMCAmountDetails>;
  }>;
}

export interface BookingWiseAMCListResult {
  result: IBookingWiseAMCList[];
  amountDetails: IAMCAmountDetails[];
  isValid: boolean;
}

export class BookingWiseAMCList implements IBookingWiseAMCList {
  cam_amc_id: string = '';
  cur_fin_yr: string = '';
  cam_booking_id: string = '';
  depot_code: string = '';
  depot_name: string = '';
  dealer_code: string = '';
  dealer_name: string = '';
  cam_service_type: string = '';
  cam_club_benifit: string = '';
  cam_inv_amt: string = '';
  cam_dealer_confirm_yn: string = '';
  cam_dealer_confirm: string = '';
  bk_installed_date: string = '';
  installation_address: string = '';
  cam_fin_year: string = '';
  cam_amc_start_date: string = '';
  cam_amc_end_date: string = '';
  cam_dealer_confirmation_date: string = '';
  payable_amount: string = '';
  cam_tsi_confirmation: string = '';
  cam_tsi_confirmation_date: string = '';
  cam_dm_confirmation: string = '';
  cam_dm_confirmation_date: string = '';
  invd_value: string = '';
  inv_invoice_no: string = '';
  inv_invoice_dt: string = '';
  listAMCMstr: any = null;
  listAMCMstrV1: any = null;

  constructor(data: Partial<IBookingWiseAMCList>) {
    Object.assign(this, {
      ...data,
    });
  }

  static processResponse(
    response: BookingWiseAMCListResponse,
  ): BookingWiseAMCListResult {
    if (
      !response?.UserValid?.ValidUserYN ||
      response.UserValid.ValidUserYN !== 'Y' ||
      response.NoOfRecord <= 0
    ) {
      return {result: [], amountDetails: [], isValid: false};
    }

    const amcList =
      (response.Ds.find(ds => ds.Key === 'Tabel0')
        ?.Value as IBookingWiseAMCList[]) || [];
    const amountDetails =
      (response.Ds.find(ds => ds.Key === 'Tabel1')
        ?.Value as IAMCAmountDetails[]) || [];

    return {
      result: amcList,
      amountDetails: amountDetails,
      isValid: response.UserValid.ValidUserYN === 'Y',
    };
  }
}
