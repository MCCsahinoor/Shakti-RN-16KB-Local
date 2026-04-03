export interface IBookingTripDetails {
    tbm_booking_id:               number;
    tbm_booking_code:             string;
    tbm_depot_code:               string;
    tbm_booked_for:               string;
    tbm_booked_for_user_id:       number;
    tbm_booked_for_mobile:        string;
    tbm_booked_for_email:         string;
    tbm_booking_reason:           string;
    tbm_trip_datetime:            string;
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

export class BookingTripDetailsEntities {
    private readonly tbm_booking_id: number;
    private readonly tbm_booking_code: string;
    private readonly tbm_depot_code: string;
    private readonly tbm_booked_for: string;
    private readonly tbm_booked_for_user_id: number;
    private readonly tbm_booked_for_mobile: string;
    private readonly tbm_booked_for_email: string;
    private readonly tbm_booking_reason: string;
    private readonly tbm_trip_datetime: string;
    private readonly tbm_trip_type: string;
    private readonly tbm_remarks: string;
    private readonly tbm_approx_distance_in_km: string;
    private readonly tbm_approx_time_in_hour: string;
    private readonly from_app: string;
    private readonly tbm_trip_days: string;
    private readonly tbm_trip_pick_up_address: string;
    private readonly tbm_trip_destination_address: string;
    private readonly tbm_trip_status: string; 

    constructor(props: IBookingTripDetails) {
        this.tbm_booking_id = props.tbm_booking_id;
        this.tbm_booking_code = props.tbm_booking_code;
        this.tbm_depot_code = props.tbm_depot_code;
        this.tbm_booked_for = props.tbm_booked_for;
        this.tbm_booked_for_user_id = props.tbm_booked_for_user_id;
        this.tbm_booked_for_mobile = props.tbm_booked_for_mobile;
        this.tbm_booked_for_email = props.tbm_booked_for_email;
        this.tbm_booking_reason = props.tbm_booking_reason;
        this.tbm_trip_datetime = props.tbm_trip_datetime;
        this.tbm_trip_type = props.tbm_trip_type;
        this.tbm_remarks = props.tbm_remarks;
        this.tbm_approx_distance_in_km = props.tbm_approx_distance_in_km;
        this.tbm_approx_time_in_hour = props.tbm_approx_time_in_hour;
        this.from_app = props.from_app;
        this.tbm_trip_days = props.tbm_trip_days;
        this.tbm_trip_pick_up_address = props.tbm_trip_pick_up_address;
        this.tbm_trip_destination_address = props.tbm_trip_destination_address;
        this.tbm_trip_status = props.tbm_trip_status; 
    }

    public get TbmBookingId() {
        return this.tbm_booking_id;
    }

    public get TbmBookingCode() {
        return this.tbm_booking_code;
    }
    
    public get TbmDepotCode() {
        return this.tbm_depot_code;
    }

    public get TbmBookedFor() {
        return this.tbm_booked_for;
    }
    
    public get TbmBookedForUserId() {
        return this.tbm_booked_for_user_id;
    }

    public get TbmBookedForMobile() {
        return this.tbm_booked_for_mobile;
    }
    
    
    public get TbmBookedForEmail() {
        return this.tbm_booked_for_email;
    }

    public get TbmBookingReason() {
        return this.tbm_booking_reason;
    }
    
    
    public get TbmTripDatetime() {
        return this.tbm_trip_datetime;
    }

    public get TbmTripType() {
        return this.tbm_trip_type;
    }
    
    public get TbmTripStatus() {
        return this.tbm_trip_status === "" ? "Pending" : this.tbm_trip_status;
    }

    public get TbmTripPickUpAddress() {
        return this.tbm_trip_pick_up_address;
    }

    public get TbmTripDestinationAddress() {
        return this.tbm_trip_destination_address;
    }

    public get TbmTripDays() {
        return this.tbm_trip_days;
    }

    public get TbmTripApproxDistanceInKm() {
        return this.tbm_approx_distance_in_km;
    }

    public get TbmTripApproxTimeInHour() {
        return this.tbm_approx_time_in_hour;
    }
 
    public get FromApp() {
        return this.from_app;
    }

    public get Remarks() {
        return this.tbm_remarks;
    }
 
}