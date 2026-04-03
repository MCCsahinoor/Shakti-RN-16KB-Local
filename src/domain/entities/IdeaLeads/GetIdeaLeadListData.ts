export interface GetIdeaLeadListDataProps {
    lead_id: string;
    contact_name: string;
    contact_addr: string;
    contact_no: string;
    status_code: string;
    status_value: string;
    lead_date: string;
    lead_status: string;
    xp_direct_yn: string;
    xp_direct_show_info_yn: string;
    depot_regn: string;
    ld_depot_code: string;
    depot_name: string;
    ld_dealer_code: string;
    dealer_name: string;
    cli_auto_id: number;
    high_job_value_yn: string;
    ld_painter_name: string;
    ld_painter_mobile: string;
    painter_name: string;
    painter_mobile: string;
}

export class GetIdeaLeadListData {
    private readonly lead_id: string;
    private readonly contact_name: string;
    private readonly contact_addr: string;
    private readonly contact_no: string;
    private readonly status_code: string;
    private readonly status_value: string;
    private readonly lead_date: string;
    private readonly lead_status: string;
    private readonly xp_direct_yn: string;
    private readonly xp_direct_show_info_yn: string;
    private readonly depot_regn: string;
    private readonly ld_depot_code: string;
    private readonly depot_name: string;
    private readonly ld_dealer_code: string;
    private readonly dealer_name: string;
    private readonly cli_auto_id: number;
    private readonly high_job_value_yn: string;
    private readonly ld_painter_name: string;
    private readonly ld_painter_mobile: string;
    private readonly painter_name: string;
    private readonly painter_mobile: string;

    constructor(props: GetIdeaLeadListDataProps) {
        this.lead_id = props.lead_id;
        this.contact_name = props.contact_name;
        this.contact_addr = props.contact_addr;
        this.contact_no = props.contact_no;
        this.status_code = props.status_code;
        this.status_value = props.status_value;
        this.lead_date = props.lead_date;
        this.lead_status = props.lead_status;
        this.xp_direct_yn = props.xp_direct_yn;
        this.xp_direct_show_info_yn = props.xp_direct_show_info_yn;
        this.depot_regn = props.depot_regn;
        this.ld_depot_code = props.ld_depot_code;
        this.depot_name = props.depot_name;
        this.ld_dealer_code = props.ld_dealer_code;
        this.dealer_name = props.dealer_name;
        this.cli_auto_id = props.cli_auto_id;
        this.high_job_value_yn = props.high_job_value_yn;
        this.ld_painter_name = props.ld_painter_name;
        this.ld_painter_mobile = props.ld_painter_mobile;
        this.painter_name = props.painter_name;
        this.painter_mobile = props.painter_mobile;
    }

    public get LeadId(): string {
        return this.lead_id;
    }

    public get ContactName(): string {
        return this.contact_name;
    }

    public get ContactAddr(): string {
        return this.contact_addr;
    }

    public get ContactNo(): string {
        return this.contact_no;
    }

    public get StatusCode(): string {
        return this.status_code;
    }

    public get StatusValue(): string {
        return this.status_value;
    }

    public get LeadDate(): string {
        return this.lead_date;
    }

    public get LeadStatus(): string {
        return this.lead_status;
    }

    public get XpDirectYn(): string {
        return this.xp_direct_yn;
    }

    public get XpDirectShowInfoYn(): string {
        return this.xp_direct_show_info_yn;
    }

    public get DepotRegn(): string {
        return this.depot_regn;
    }

    public get LdDepotCode(): string {
        return this.ld_depot_code;
    }

    public get DepotName(): string {
        return this.depot_name;
    }

    public get LdDealerCode(): string {
        return this.ld_dealer_code;
    }

    public get DealerName(): string {
        return this.dealer_name;
    }

    public get CliAutoId(): number {
        return this.cli_auto_id;
    }

    public get HighJobValueYn(): string {
        return this.high_job_value_yn;
    }

    public get LdPainterName(): string {
        return this.ld_painter_name;
    }

    public get LdPainterMobile(): string {
        return this.ld_painter_mobile;
    }

    public get PainterName(): string {
        return this.painter_name;
    }

    public get PainterMobile(): string {
        return this.painter_mobile;
    }
}
