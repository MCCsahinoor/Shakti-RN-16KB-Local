export interface CNListDataProps {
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
    TrialTokenList: string
}
export class CNListData {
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
    private readonly TrialTokenList: string;

    constructor(props: CNListDataProps) {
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
        this.TrialTokenList = props.TrialTokenList;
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
    public get CNTrialTokenList(): string {
        return this.TrialTokenList;
    }
    public get DocAndDate(): string {
        return `${this.doc_ref_no}  (${this.doc_ref_no_dt})`;
    }

}