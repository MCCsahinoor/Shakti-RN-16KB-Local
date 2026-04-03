export interface IConsumerSamplingResponse {
    site_id: number;
    display_id: string;
    regn_new: string;
    depot_name: string;
    dealer_code: string;
    dealer_name: string;
    samp_date: string;
    sam_status: string;
    painter_name: string;
    customer_name: string;
    customer_phone_no: string;
    customer_address: string;
    customer_pincode: string;
    som_order_id: number;
    som_date: string;
    CN_number: string;
    CN_date: string;
}

export class ConsumerSamplingEntity {
    private readonly site_id: number;
    private readonly display_id: string;
    private readonly regn_new: string;
    private readonly depot_name: string;
    private readonly dealer_code: string;
    private readonly dealer_name: string;
    private readonly samp_date: string;
    private readonly sam_status: string;
    private readonly painter_name: string;
    private readonly customer_name: string;
    private readonly customer_phone_no: string;
    private readonly customer_address: string;
    private readonly customer_pincode: string;
    private readonly som_order_id: number;
    private readonly som_date: string;
    private readonly CN_number: string;
    private readonly CN_date: string;


    constructor(props: IConsumerSamplingResponse) {
        this.site_id = props.site_id;
        this.display_id = props.display_id;
        this.regn_new = props.regn_new;
        this.depot_name = props.depot_name;
        this.dealer_code = props.dealer_code;
        this.dealer_name = props.dealer_name;
        this.samp_date = props.samp_date;
        this.sam_status = props.sam_status;
        this.painter_name = props.painter_name;
        this.customer_name = props.customer_name;
        this.customer_phone_no = props.customer_phone_no;
        this.customer_address = props.customer_address;
        this.customer_pincode = props.customer_pincode;
        this.som_order_id = props.som_order_id;
        this.som_date = props.som_date;
        this.CN_number = props.CN_number;
        this.CN_date = props.CN_date;
    }

    public get Site_id(): number {
        return this.site_id;
    }

    public get Display_id(): string {
        return this.display_id;
    }

    public get Regn_new(): string {
        return this.regn_new;
    }

    public get Depot_name(): string {
        return this.depot_name;
    }

    public get Dealer_code(): string {
        return this.dealer_code;
    }

    public get Dealer_name(): string {
        return this.dealer_name;
    }

    public get Samp_date(): string {
        return this.samp_date;
    }

    public get Sam_status(): string {
        return this.sam_status;
    }

    public get Painter_name(): string {
        return this.painter_name;
    }

    public get Customer_name(): string {
        return this.customer_name;
    }

    public get Customer_phone_no(): string {
        return this.customer_phone_no;
    }

    public get Customer_address(): string {
        return this.customer_address;
    }

    public get Customer_pincode(): string {
        return this.customer_pincode;
    }

    public get Som_order_id(): number {
        return this.som_order_id;
    }

    public get Som_date(): string {
        return this.som_date;
    }

    public get Credit_note_number(): string {
        return this.CN_number;
    }

    public get Credit_note_date(): string {
        return this.CN_date;
    }
}