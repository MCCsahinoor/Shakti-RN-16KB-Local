export interface IDealerLocationGetEntitiesProps {
    id:          number;
    depot_code:  string;
    depot_name:  string;
    dealer_code: string;
    dealer_name: string;
    booking_id:  number;
    longitude:   string;
    latitude:    string;
    accuracy:    string;
}

export class DealerLocationGetEntities {
    private readonly id: number;
    private readonly depot_code: string;
    private readonly depot_name: string;
    private readonly dealer_code: string;
    private readonly dealer_name: string;
    private readonly booking_id: number;
    private readonly longitude: string;
    private readonly latitude: string;
    private readonly accuracy: string;

    constructor(props: IDealerLocationGetEntitiesProps) {
        this.id = props.id;
        this.depot_code = props.depot_code;
        this.depot_name = props.depot_name;
        this.dealer_code = props.dealer_code;
        this.dealer_name = props.dealer_name;
        this.booking_id = props.booking_id;
        this.longitude = props.longitude;
        this.latitude = props.latitude;
        this.accuracy = props.accuracy;
    }

    public get Id() {
        return this.id;
    }

    public get DepotCode() {
        return this.depot_code;
    }
    
    public get DepotName() {
        return this.depot_name;
    }

    public get DealerCode() {
        return this.dealer_code;
    }
    
    public get DealerName() {
        return this.dealer_name;
    }

    public get BookingId() {
        return this.booking_id;
    }
    
    public get Longitude() {
        return this.longitude;
    }

    public get Latitude() {
        return this.latitude;
    }

    public get Accuracy() {
        return this.accuracy;
    }
    
    
}