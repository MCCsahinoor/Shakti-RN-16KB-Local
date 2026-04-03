export interface GetDashboardSalesDataProps {
    dlr_code: string,
    chld_code: string,
    ly_vol: number,
    ty_vol: number,
    gr_vol: number,
    ly_val: number,
    ty_val: number,
    gr_val: number,
    asOn: string,
    asOnT: string,
    oec_desc: string,
    index: string,
}
const chartColors = [
    '#EDB982', '#12918E', '#005779', '#E25706', '#F1911A',
    '#0E2D39', '#114A48', '#C88517', '#D6A529', '#007C84',
    '#FF6F61', '#6B4226', '#1B998B', '#2E294E', '#E71D36',
    '#FF9F1C', '#4A4E69', '#9A8C98', '#22223B', '#F2E9E4',
    '#264653', '#2A9D8F', '#E9C46A', '#F4A261', '#E76F51',
    '#D62828', '#003049', '#F77F00', '#FCBF49', '#EAE2B7',
    '#8ECAE6', '#219EBC', '#023047', '#FFB703', '#FB8500',
    '#390099', '#9E0059', '#FF0054', '#FF5400', '#FFBD00',
    '#0D3B66', '#FAF0CA', '#F4D35E', '#EE964B', '#F95738',
    '#6A4C93', '#1982C4', '#8AC926', '#FFCA3A', '#FF595E',
    '#2D3142', '#4F5D75', '#BFC0C0', '#FFFFFF', '#EF8354',
    '#114B5F', '#028090', '#E4FDE1', '#456990', '#F45B69',
    '#780000', '#C1121F', '#FDF0D5', '#003049', '#669BBC',
    '#5F0F40', '#9A031E', '#FB8B24', '#E36414', '#0F4C5C',
    '#231942', '#5E548E', '#9F86C0', '#BE95C4', '#E0B1CB',
    '#006D77', '#83C5BE', '#EDF6F9', '#FFDDD2', '#E29578',
    '#2B2D42', '#8D99AE', '#EDF2F4', '#EF233C', '#D90429',
    '#001219', '#005F73', '#0A9396', '#94D2BD', '#E9D8A6',
    '#EE9B00', '#CA6702', '#BB3E03', '#AE2012', '#9B2226',
    '#3A86FF', '#8338EC', '#FF006E', '#FB5607', '#FFBE0B'
];
export class GetDashboardSalesData {
    private readonly dlr_code: string;
    private readonly chld_code: string;
    private readonly ly_vol: number;
    private readonly ty_vol: number;
    private readonly gr_vol: number;
    private readonly ly_val: number;
    private readonly ty_val: number;
    private readonly gr_val: number;
    private readonly asOn: string;
    private readonly oec_desc: string;
    private readonly index: string;

    constructor(props: GetDashboardSalesDataProps) {
        this.dlr_code = props.dlr_code;
        this.chld_code = props.chld_code;
        this.ly_vol = props.ly_vol;
        this.ty_vol = props.ty_vol;
        this.gr_vol = props.gr_vol;
        this.ly_val = props.ly_val;
        this.ty_val = props.ty_val;
        this.gr_val = props.gr_val;
        this.asOn = props.asOn;
        this.oec_desc = props.oec_desc;
        this.index = props.index;
    }

    public get DlrCode(): string {
        return this.dlr_code;
    }
    public get ChldCode(): string {
        return this.chld_code;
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
    public get Label(): string {
        return this.oec_desc;
    }
    public getColor(): string {
        const idx = parseInt(this.index, 10);
        return chartColors[idx % chartColors.length];
    }


    public getValueByType(type: 'TY' | 'LY'): number {
        return type === 'TY' ? this.ty_val : this.ly_val;
    }

    public shouldInclude(type: 'TY' | 'LY'): boolean {
        return type === 'TY' ? this.ty_val > 0 : this.ly_val > 0;
    }

}



