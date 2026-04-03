export interface FlexMonitoringDealerFlexDtlsDataProps {
    doc_path: string,
    longitude: string,
    latitude: string,
    accuracy: string,
    address: string,

}
export class FlexMonitoringDealerFlexDtlsData {
    private readonly doc_path: string;
    private readonly longitude: string;
    private readonly latitude: string;
    private readonly accuracy: string;
    private readonly address: string;

    constructor(props: FlexMonitoringDealerFlexDtlsDataProps) {
        this.doc_path = props.doc_path;
        this.longitude = props.longitude;
        this.latitude = props.latitude;
        this.accuracy = props.accuracy;
        this.address = props.address;
    }

    public get DocPath(): string {
        return this.doc_path;
    }
    public get Longitude(): string {
        return this.longitude;
    }

    public get Latitude(): string {
        return this.latitude;
    }
    public get Accuracy(): string {
        return this.accuracy;
    }

    public get Address(): string {
        return this.address;
    }
}