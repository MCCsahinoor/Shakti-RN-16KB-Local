export interface LocationDetail {
    location_seq: number;
    place_id:     string;
    latitude:     string;
    longitude:    string;
    alt:          string;
    address:      string;
}

export class LocationDetailEntities {
    private readonly location_seq: number;
    private readonly place_id: string;
    private readonly latitude: string;
    private readonly longitude: string;
    private readonly alt: string;
    private readonly address: string;

    constructor(props: LocationDetail) {
        this.location_seq = props.location_seq;
        this.place_id = props.place_id;
        this.latitude = props.latitude;
        this.longitude = props.longitude;
        this.alt = props.alt;
        this.address = props.address;
    }

    public get LocationSeq() {
        return this.location_seq;
    }

    public get PlaceId() {
        return this.place_id;
    }
    

    public get Latitude() {
        return this.latitude;
    }

    public get Longitude() {
        return this.longitude;
    }
    
    public get Alt() {
        return this.alt;
    }

    public get Address() {
        return this.address;
    }
    
    public get Typ() {
        return "";
    }
}
