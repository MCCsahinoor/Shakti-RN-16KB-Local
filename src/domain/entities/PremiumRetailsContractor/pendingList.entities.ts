export interface PendingList {
    region: string;
    depot: string;
    depot_code: string;
    dealer_number: string;
    painter_name: string;
    painter_code: string;
    painter_mobile: string;
    painter_guid: string;
    painter_sfid: string;
    painter_status: string;
    painter_active_status: string;
}

export class PendingListEntity {
    private readonly region: string;
    private readonly depot: string;
    private readonly depot_code: string;
    private readonly dealer_number: string;
    private readonly painter_name: string;
    private readonly painter_code: string;
    private readonly painter_mobile: string;
    private readonly painter_guid: string;
    private readonly painter_sfid: string;
    private readonly painter_status: string;
    private readonly painter_active_status: string;

    constructor(props: PendingList) {
        this.region = props.region;
        this.depot = props.depot;
        this.depot_code = props.depot_code;
        this.dealer_number = props.dealer_number;
        this.painter_name = props.painter_name;
        this.painter_code = props.painter_code;
        this.painter_mobile = props.painter_mobile;
        this.painter_guid = props.painter_guid;
        this.painter_sfid = props.painter_sfid;
        this.painter_status = props.painter_status;
        this.painter_active_status = props.painter_active_status;
    }

    public get Region(): string {
        return this.region;
    }

    public get Depot(): string {
        return this.depot;
    }

    public get Depot_code(): string {
        return this.depot_code;
    }

    public get Dealer_number(): string {
        return this.dealer_number;
    }

    public get Painter_name(): string {
        return this.painter_name;
    }

    public get Painter_code(): string {
        return this.painter_code;
    }

    public get Painter_mobile(): string {
        return this.painter_mobile;
    }

    public get Painter_guid(): string {
        return this.painter_guid;
    }

    public get Painter_sfid(): string {
        return this.painter_sfid;
    }

    public get Painter_status(): string {
        return this.painter_status;
    }

    public get Painter_active_status(): string {
        return this.painter_active_status;
    }
}
