import { BookingTripDetailsEntities } from "../entities/TMS/BookingTripDetails.entities";
import { LocationDetailEntities } from "../entities/TMS/LocationDetail.entities";
import { TaxiBookingDealerAvailableTripEntities } from "../entities/TMS/TaxiBookingDealerAvailableTrip.entities";
import { IGetDealerTripListDataEntities } from "../entities/TMS/TripList.entities";

export interface ITaxiBookingDealerAvailableTripResponse {
    NoOfRecord: number;
    Msg: string;
    ValidUserYN: string;
    data: TaxiBookingDealerAvailableTripEntities[];
}

export interface IInsertDealerTripDetailsResponse {
    depot_code: string;
    booked_for: string;
    booked_for_user_id: string;
    booked_for_mobile: string;
    booked_for_email: string;
    booking_reason: string;
    trip_datetime: string;
    trip_type: string;
    remarks: string;
    approx_distance_in_km: string;
    approx_time_in_hour: string;
    app_name: string;
    trip_days: string;
    trip_pick_up_address: string;
    trip_destination_address: string;
    number_of_person: string;
    location_details: LocationDetail[];
}

export interface LocationDetail {
    location_seq: number;
    place_id: string;
    latitude: string;
    longitude: string;
    alt: string;
    address: string;
}


export interface IInsertDealerTripDetailsRes {
    NoOfRecord: number;
    Msg: string;
    ValidUserYN: string;
} 


export interface IGetTRipList {
    FinYear: string; 
} 

export interface IGetDealerTripListResponse {
    NoOfRecord: number;
    Msg: string;
    ValidUserYN: string;
    data: IGetDealerTripListDataEntities[];
}


export interface IGetDealerTripDetails {
    BookingId: number;
    FinYear: string;
}

export interface IGetDealerTripDetailsResponse {
    NoOfRecord: number;
    Msg: string;
    ValidUserYN: string;
    tripDetails: BookingTripDetailsEntities[];
    locationDetails: LocationDetailEntities[];
}

export interface IDeleteDealerTripDetails {
    BookingId: number; 
}

export interface ITMSRepository {
    GetTaxiBookingDealerAvailableTrip(credentials: IGetTRipList): Promise<ITaxiBookingDealerAvailableTripResponse>
    InsertDealerTripDetails(credentials: IInsertDealerTripDetailsResponse): Promise<IInsertDealerTripDetailsRes>
    GetDealerTripList(credentials: IGetTRipList): Promise<IGetDealerTripListResponse>
    GetDealerTripDetails(data: IGetDealerTripDetails): Promise<IGetDealerTripDetailsResponse>
    DeleteDealerTripDetails(data: IDeleteDealerTripDetails): Promise<any>
}