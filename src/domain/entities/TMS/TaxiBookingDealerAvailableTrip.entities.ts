export interface ITaxiBookingDealerAvailableTrip {
    tbdm_depot_code: string;
    tbdm_dealer_category: string;
    tbdm_dealer_name: string;
    tbdm_fin_year: string;
    tbdm_no_of_trip: number;
    tbdm_no_of_trip_consumed: number;
}

export class TaxiBookingDealerAvailableTripEntities {
    private readonly tbdm_depot_code: string;
    private readonly tbdm_dealer_category: string;
    private readonly tbdm_dealer_name: string;
    private readonly tbdm_fin_year: string;
    private readonly tbdm_no_of_trip: number;
    private readonly tbdm_no_of_trip_consumed: number;

    constructor(props: ITaxiBookingDealerAvailableTrip) {
        this.tbdm_depot_code = props.tbdm_depot_code;
        this.tbdm_dealer_category = props.tbdm_dealer_category;
        this.tbdm_dealer_name = props.tbdm_dealer_name;
        this.tbdm_fin_year = props.tbdm_fin_year;
        this.tbdm_no_of_trip = props.tbdm_no_of_trip;
        this.tbdm_no_of_trip_consumed = props.tbdm_no_of_trip_consumed;
    }

    public get tbdmDepotCode(): string {
        return this.tbdm_depot_code;
    }

    public get tbdmDealerCategory(): string {
        return this.tbdm_dealer_category;
    }

    public get tbdmDealerName(): string {
        return this.tbdm_dealer_name;
    }

    public get tbdmFinYear(): string {
        return this.tbdm_fin_year;
    }

    public get tbdmNoOfTrip(): number {
        return this.tbdm_no_of_trip;
    }

    public get tbdmNoOfTripConsumed(): number {
        return this.tbdm_no_of_trip_consumed;
    }
     

}