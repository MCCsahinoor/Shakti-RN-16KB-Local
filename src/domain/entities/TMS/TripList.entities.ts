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

export class IGetDealerTripListDataEntities {
    private readonly tbm_booking_id: number;
    private readonly tbm_booking_code: string;
    private readonly tbm_booked_for: string;
    private readonly tbm_booked_for_mobile: string;
    private readonly tbm_booked_for_email: string;
    private readonly tbm_trip_datetime: string;
    private readonly tbm_trip_pick_up_address: string;
    private readonly tbm_trip_destination_address: string;
    private readonly tbm_trip_status: string;

    constructor(props: IGetDealerTripListData) {
        this.tbm_booking_id = props.tbm_booking_id;
        this.tbm_booking_code = props.tbm_booking_code;
        this.tbm_booked_for = props.tbm_booked_for;
        this.tbm_booked_for_mobile = props.tbm_booked_for_mobile;
        this.tbm_booked_for_email = props.tbm_booked_for_email;
        this.tbm_trip_datetime = props.tbm_trip_datetime;
        this.tbm_trip_pick_up_address = props.tbm_trip_pick_up_address;
        this.tbm_trip_destination_address = props.tbm_trip_destination_address;
        this.tbm_trip_status = props.tbm_trip_status;
    }

    public get TbmBookingId(): number {
        return this.tbm_booking_id;
    }

    public get TbmBookingCode(): string {
        return this.tbm_booking_code;
    }
    
    public get TbmBookedFor(): string {
        return this.tbm_booked_for;
    }

    public get TbmBookedForMobile(): string {
        return this.tbm_booked_for_mobile;
    }
    
    public get TbmBookedForEmail(): string {
        return this.tbm_booked_for_email;
    }

    public get TbmTripDatetime(): string {
        return this.tbm_trip_datetime;
    }
    
    
    public get TbmTripPickUpAddress(): string {
        return this.tbm_trip_pick_up_address;
    }

    public get TbmTripDestinationAddress(): string {
        return this.tbm_trip_destination_address;
    }
    
    
    public get TbmTripStatus(): string {
        return this.tbm_trip_status;
    }
    
    
}