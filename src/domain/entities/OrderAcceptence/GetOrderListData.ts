export interface GetOrderListDataProps {
    oh_hdr_id: number;
    oh_display_id: string;
    r_name: string;
    r_display_id: string;
    oh_status: string;
    ConfirmedOn: string;
    oh_dist_code: string;
    Distributor: string;
    Type: string;
    ih_invoice_display_id: string;
    oh_approve_status: string;
}

export class GetOrderListData {
    private readonly oh_hdr_id: number;
    private readonly oh_display_id: string;
    private readonly r_name: string;
    private readonly r_display_id: string;
    private readonly oh_status: string;
    private readonly ConfirmedOn: string;
    private readonly oh_dist_code: string;
    private readonly Distributor: string;
    private readonly Type: string;
    private readonly ih_invoice_display_id: string;
    private readonly oh_approve_status: string;

    constructor(props: GetOrderListDataProps) {
        this.oh_hdr_id = props.oh_hdr_id;
        this.oh_display_id = props.oh_display_id;
        this.r_name = props.r_name;
        this.r_display_id = props.r_display_id;
        this.oh_status = props.oh_status;
        this.ConfirmedOn = props.ConfirmedOn;
        this.oh_dist_code = props.oh_dist_code;
        this.Distributor = props.Distributor;
        this.Type = props.Type;
        this.ih_invoice_display_id = props.ih_invoice_display_id;
        this.oh_approve_status = props.oh_approve_status;
    }

    public get OhHdrId(): number {
        return this.oh_hdr_id;
    }

    public get OhDisplayId(): string {
        return this.oh_display_id;
    }

    public get RName(): string {
        return this.r_name;
    }

    public get RDisplayId(): string {
        return this.r_display_id;
    }

    public get OhStatus(): string {
        return this.oh_status;
    }

    public get ConfirmedOnDate(): string {
        return this.ConfirmedOn;
    }

    public get OhDistCode(): string {
        return this.oh_dist_code;
    }

    public get DistributorName(): string {
        return this.Distributor;
    }

    public get OrderType(): string {
        return this.Type;
    }

    public get InvoiceDisplayId(): string {
        return this.ih_invoice_display_id;
    }

    public get OhApproveStatus(): string {
        return this.oh_approve_status;
    }
}
