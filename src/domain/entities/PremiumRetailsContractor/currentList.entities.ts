export interface AcceptRejectList {
    region: string;
    depot: string;
    dealer: string;
    painter_name: string;
    painter_code: string;
    painter_mobile: string;
    painter_guid: string;
    painter_status: string;
    painter_active_status: string;
    prc_accept_yn: string;
    accept_reject_date: string;
}

export class CurrentListEntity {
    private readonly region: string;
    private readonly depot: string;
    private readonly dealer: string;
    private readonly painter_name: string;
    private readonly painter_code: string;
    private readonly painter_mobile: string;
    private readonly painter_guid: string;
    private readonly painter_status: string;
    private readonly painter_active_status: string;
    private readonly prc_accept_yn: string;
    private readonly accept_reject_date: string;

    constructor(props: AcceptRejectList) {
        this.region = props.region;
        this.depot = props.depot;
        this.dealer = props.dealer;
        this.painter_name = props.painter_name;
        this.painter_code = props.painter_code;
        this.painter_mobile = props.painter_mobile;
        this.painter_guid = props.painter_guid;
        this.painter_status = props.painter_status;
        this.painter_active_status = props.painter_active_status;
        this.prc_accept_yn = props.prc_accept_yn;
        this.accept_reject_date = props.accept_reject_date;
    }

    public get Region(): string {
        return this.region;
    }

    public get Depot(): string {
        return this.depot;
    }

    public get Dealer(): string {
        return this.dealer;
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

    public get Painter_status(): string {
        return this.painter_status;
    }

    public get Painter_active_status(): string {
        return this.painter_active_status;
    }

    public get Prc_accept_yn(): string {
        return this.prc_accept_yn;
    }

    public get Accept_reject_date(): string {
        return this.accept_reject_date;
    }

}