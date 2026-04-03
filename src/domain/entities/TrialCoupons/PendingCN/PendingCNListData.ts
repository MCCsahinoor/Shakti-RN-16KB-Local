export interface PendingCNListDataProps {
    painter_name: string,
    painter_mobile: string,
    payment_date: string,
    doc_ref_no: string,
    doc_ref_no_dt: string,
    cn_id: number,
    tot_amt: string,
    dt: string,
    amt: number,
    msg: string,
    normal_exception: string,
    consumed_by: string,
    product_name: string,
    token: string,
    ValueTokenList: string

}
export class PendingCNListData {
    private readonly painter_name: string;
    private readonly painter_mobile: string;
    private readonly payment_date: string;
    private readonly doc_ref_no: string;
    private readonly doc_ref_no_dt: string;
    private readonly cn_id: number;
    private readonly tot_amt: string;
    private readonly dt: string;
    private readonly amt: number;
    private readonly msg: string;
    private readonly normal_exception: string;
    private readonly consumed_by: string;
    private readonly product_name: string;
    private readonly token: string;
    private readonly ValueTokenList: string;

    constructor(props: PendingCNListDataProps) {
        this.painter_name = props.painter_name;
        this.painter_mobile = props.painter_mobile;
        this.payment_date = props.payment_date;
        this.doc_ref_no = props.doc_ref_no;
        this.doc_ref_no_dt = props.doc_ref_no_dt;
        this.cn_id = props.cn_id;
        this.tot_amt = props.tot_amt;
        this.dt = props.dt;
        this.amt = props.amt;
        this.msg = props.msg;
        this.normal_exception = props.normal_exception;
        this.consumed_by = props.consumed_by;
        this.product_name = props.product_name;
        this.token = props.token;
        this.ValueTokenList = props.ValueTokenList;
    }

    public get PainterName(): string {
        return this.painter_name;
    }
    public get PainterMobile(): string {
        return this.painter_mobile;
    }
    public get PaymentDate(): string {
        return this.payment_date;
    }
    public get DocRefNo(): string {
        return this.doc_ref_no;
    }
    public get DocRefNoDt(): string {
        return this.doc_ref_no_dt;
    }
    public get CnId(): number {
        return this.cn_id;
    }
    public get TotAmt(): string {
        return this.tot_amt;
    }
    public get Dt(): string {
        return this.dt;
    }
    public get Amt(): number {
        return this.amt;
    }
    public get Msg(): string {
        return this.msg;
    }
    public get NormalException(): string {
        return this.normal_exception;
    }
    public get ConsumedBy(): string {
        return this.consumed_by;
    }
    public get ProductName(): string {
        return this.product_name;
    }
    public get Token(): string {
        return this.token;
    }
    public get ValueTokenListData(): string {
        return this.ValueTokenList;
    }
    public get DocAndDate(): string {
        return `${this.doc_ref_no}  (${this.doc_ref_no_dt})`;
    }

}