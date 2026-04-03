export interface IGetSiteSamplingListDataProps {
    samp_id: number
    samp_display_id: string
    depot_regn: string
    depot_name: string
    dealer_code: string
    dealer_name: string
    samp_date: string
    samp_type: string
    samp_status: string
    planned_by: string
}

export interface IGetSiteSamplingDtlsDataProps {
    ssh_hdr_id: number
    site_id: number
    samp_display_id: string
    depot_regn: string
    depot_name: string
    dealer_code: string
    dealer_name: string
    samp_date: string
    samp_type: string
    samp_status: string
    painter_code: string
    painter_name: string
    painter_mobile: string
    qty: number
    sku_code: string
    sku_desc: string
    prd_code: string
    prd_desc: string
    customer_name: string
    customer_phone_no: string
    customer_address: string
    sku_apprv_yn: string
}

export interface IGetSiteConfirmationDataProps {
    ssh_hdr_id: number
    site_id: number
    samp_display_id: string
}

export class GetSiteSamplingListDataEntities {
    private readonly samp_id: number;
    private readonly samp_display_id: string;
    private readonly depot_regn: string;
    private readonly depot_name: string;
    private readonly dealer_name: string;
    private readonly samp_date: string;
    private readonly samp_status: string;
    private readonly planned_by: string;


    constructor(props: IGetSiteSamplingListDataProps) {
        this.samp_id = props.samp_id;
        this.samp_display_id = props.samp_display_id;
        this.depot_regn = props.depot_regn;
        this.depot_name = props.depot_name;
        this.dealer_name = props.dealer_name;
        this.samp_date = props.samp_date;
        this.samp_status = props.samp_status;
        this.planned_by = props.planned_by;
    }

    public get SampId(): number {
        return this.samp_id;
    }

    public get SampDisplayId(): string {
        return this.samp_display_id;
    }

    public get DepotRegn(): string {
        return this.depot_regn;
    }

    public get DepotName(): string {
        return this.depot_name;
    }

    public get DealerName(): string {
        return this.dealer_name;
    }

    public get SampDate(): string {
        return this.samp_date;
    }

    public get SampStatus(): string {
        return this.samp_status;
    }

    public get PlannedBy(): string {
        return this.planned_by;
    }
}

export class GetSiteSamplingDtlsDataEntities {
    private readonly ssh_hdr_id: number;
    private readonly site_id: number;
    private readonly samp_display_id: string;
    private readonly depot_regn: string;
    private readonly depot_name: string;
    private readonly dealer_name: string;
    private readonly samp_date: string;
    private readonly samp_type: string;
    private readonly samp_status: string;
    private readonly painter_code: string;
    private readonly painter_name: string;
    private readonly painter_mobile: string;
    private readonly qty: number;
    private readonly sku_code: string;
    private readonly sku_desc: string;
    private readonly prd_code: string;
    private readonly prd_desc: string;
    private readonly customer_name: string;
    private readonly customer_phone_no: string;
    private readonly customer_address: string;
    private readonly sku_apprv_yn: string;

    constructor(props: IGetSiteSamplingDtlsDataProps) {
        this.ssh_hdr_id = props.ssh_hdr_id;
        this.site_id = props.site_id;
        this.samp_display_id = props.samp_display_id;
        this.depot_regn = props.depot_regn;
        this.depot_name = props.depot_name;
        this.dealer_name = props.dealer_name;
        this.samp_date = props.samp_date;
        this.samp_type = props.samp_type;
        this.samp_status = props.samp_status;
        this.painter_code = props.painter_code;
        this.painter_name = props.painter_name;
        this.painter_mobile = props.painter_mobile;
        this.qty = props.qty;
        this.sku_code = props.sku_code;
        this.sku_desc = props.sku_desc;
        this.prd_code = props.prd_code;
        this.prd_desc = props.prd_desc;
        this.customer_name = props.customer_name;
        this.customer_phone_no = props.customer_phone_no;
        this.customer_address = props.customer_address;
        this.sku_apprv_yn = props.sku_apprv_yn;
    }

    public get SshHdrId(): number {
        return this.ssh_hdr_id;
    }

    public get SiteId(): number {
        return this.site_id;
    }

    public get PrdDesc(): string {
        return this.prd_desc;
    }

    public get SkuDesc(): string {
        return this.sku_desc;
    }

    public get SkuCode(): string {
        return this.sku_code;
    }

    public get SkuApprvYn(): string {
        return this.sku_apprv_yn;
    }

}
