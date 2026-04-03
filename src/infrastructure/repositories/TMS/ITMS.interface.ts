export interface IGetDealerTripList {
    data: IGetDealerTripListData[];
    message: string;
    statusCode: number;
    NoOfRecords: number;
    ValidUserYN: string;
}

export interface IGetDealerTripListData {
    tbm_booking_id: number;
    tbm_booking_code: string;
    tbm_booked_for: string;
    tbm_booked_for_mobile: string;
    tbm_booked_for_email: string;
    tbm_trip_datetime: string;
    tbm_trip_pick_up_address: string;
    tbm_trip_destination_address: string;
    tbm_trip_status: string;
}


export interface IGetDealerTripDetailsAllData {
    data:        Datum[];
    message:     string;
    statusCode:  number;
    NoOfRecords: number;
    ValidUserYN: string;
}

export interface Datum {
    tbm_booking_id:               number;
    tbm_booking_code:             string;
    tbm_depot_code:               string;
    tbm_booked_for:               string;
    tbm_booked_for_user_id:       number;
    tbm_booked_for_mobile:        string;
    tbm_booked_for_email:         string;
    tbm_booking_reason:           string;
    tbm_trip_datetime:            Date;
    tbm_trip_type:                string;
    tbm_remarks:                  string;
    tbm_approx_distance_in_km:    string;
    tbm_approx_time_in_hour:      string;
    from_app:                     string;
    tbm_trip_days:                string;
    tbm_trip_pick_up_address:     string;
    tbm_trip_destination_address: string;
    tbm_trip_status:              string;
    location_details:             LocationDetail[];
}

export interface LocationDetail {
    location_seq: number;
    place_id:     string;
    latitude:     string;
    longitude:    string;
    alt:          string;
    address:      string;
}
