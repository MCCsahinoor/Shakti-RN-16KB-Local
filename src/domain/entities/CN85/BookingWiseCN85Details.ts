export interface IBookingWiseCN85Details {
  bk_booking_id: string;
  bk_location_code: string;
  depot_name: string;
  dealer_code: string;
  dealer_name: string;
  single_target_volume: string;
  single_achived_volume: string;
  single_pending_volume: string;
  dual_target_volume: string;
  dual_achived_volume: string;
  dual_pending_volume: string;
  proposed_refund_amount: string;
  actual_refund_amount: string;
  Status: string;
  target_Period: string;
  cnbvd_from_date: string;
  cnbvd_to_date: string;
  single_volume_type: string;
  dual_volume_type: string;
  target_category: string;
  single_uom: string;
  dual_uom: string;
  bk_installed_date: string;
  installation_address: string;
  listBookingWiseCN85: any;
}

export interface BookingWiseCN85Response {
  UserValid: {ValidUserYN: string};
  NoOfRecord: number;
  Ds: Array<{Value: Array<IBookingWiseCN85Details>}>;
}

export interface BookingWiseCN85Result {
  result: IBookingWiseCN85Details[];
  isValid: boolean;
}

export class BookingWiseCN85Details implements IBookingWiseCN85Details {
  bk_booking_id: string = '';
  bk_location_code: string = '';
  depot_name: string = '';
  dealer_code: string = '';
  dealer_name: string = '';
  single_target_volume: string = '';
  single_achived_volume: string = '';
  single_pending_volume: string = '';
  dual_target_volume: string = '';
  dual_achived_volume: string = '';
  dual_pending_volume: string = '';
  proposed_refund_amount: string = '';
  actual_refund_amount: string = '';
  Status: string = '';
  target_Period: string = '';
  cnbvd_from_date: string = '';
  cnbvd_to_date: string = '';
  single_volume_type: string = '';
  dual_volume_type: string = '';
  target_category: string = '';
  single_uom: string = '';
  dual_uom: string = '';
  bk_installed_date: string = '';
  installation_address: string = '';
  listBookingWiseCN85: any = null;

  [key: string]: any;

  constructor(data: Partial<IBookingWiseCN85Details>) {
    Object.assign(this, {
      ...data,
      single_achived_volume: data.single_achived_volume ?? 0.0,
      dual_achived_volume: data.dual_achived_volume ?? 0.0,
    });
  }

  static processResponse(
    response: BookingWiseCN85Response,
  ): BookingWiseCN85Result {
    if (
      !response?.UserValid?.ValidUserYN ||
      response.UserValid.ValidUserYN !== 'Y' ||
      response.NoOfRecord <= 0
    ) {
      return {result: [], isValid: false};
    }

    const result = (response.Ds[0]?.Value || []).map(
      item => new BookingWiseCN85Details(item),
    );
    return {result, isValid: true};
  }
}
