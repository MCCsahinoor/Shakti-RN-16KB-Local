export interface GetDashboardSalesProductLevelDataProps {
    dlr_code: string,
    chld_code: string,
    oec_desc: string,
    oeb_desc: string,
    ly_vol: number,
    ty_vol: number,
    gr_vol: number,
    ly_val: number,
    ty_val: number,
    gr_val: number,
    asOn: string,
    asOnT: string
}
export class GetDashboardSalesProductLevelData {
    private readonly dlr_code: string;
    private readonly chld_code: string;
    private readonly oec_desc: string;
    private readonly oeb_desc: string;
    private readonly ly_vol: number;
    private readonly ty_vol: number;
    private readonly gr_vol: number;
    private readonly ly_val: number;
    private readonly ty_val: number;
    private readonly gr_val: number;
    private readonly asOn: string;

    constructor(props: GetDashboardSalesProductLevelDataProps) {
        this.dlr_code = props.dlr_code;
        this.chld_code = props.chld_code;
        this.oec_desc = props.oec_desc;
        this.oeb_desc = props.oeb_desc;
        this.ly_vol = props.ly_vol;
        this.ty_vol = props.ty_vol;
        this.gr_vol = props.gr_vol;
        this.ly_val = props.ly_val;
        this.ty_val = props.ty_val;
        this.gr_val = props.gr_val;
        this.asOn = props.asOn;
    }

    public get DlrCode(): string {
        return this.dlr_code;
    }
    public get ChldCode(): string {
        return this.chld_code;
    }
    public get OecDesc(): string {
        return this.oec_desc;
    }
    public get OebDesc(): string {
        return this.oeb_desc;
    }
    public get LyVol(): number {
        return this.ly_vol;
    }
    public get TyVol(): number {
        return this.ty_vol;
    }
    public get GrVol(): number {
        return this.gr_vol;
    }
    public get LyVal(): number {
        return this.ly_val;
    }
    public get TyVal(): number {
        return this.ty_val;
    }
    public get GrVal(): number {
        return this.gr_val;
    }
    public get AsOn(): string {
        return this.asOn;
    }
}