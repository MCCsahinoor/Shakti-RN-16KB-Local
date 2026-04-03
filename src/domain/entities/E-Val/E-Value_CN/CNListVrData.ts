export interface CNListVrDataProps {
    doc_ref_no: string,
    doc_ref_no_dt: string,
    amt: number,
    cn_id: number
}
export class CNListVrData {
    private readonly doc_ref_no: string;
    private readonly doc_ref_no_dt: string;
    private readonly amt: number;
    private readonly cn_id: number;

    constructor(props: CNListVrDataProps) {
        this.doc_ref_no = props.doc_ref_no;
        this.doc_ref_no_dt = props.doc_ref_no_dt;
        this.amt = props.amt;
        this.cn_id = props.cn_id;
    }

    public get DocRefNo(): string {
        return this.doc_ref_no;
    }
    public get DocRefNoDt(): string {
        return this.doc_ref_no_dt;
    }

    public get Amt(): number {
        return this.amt;
    }

    public get CnId(): number {
        return this.cn_id;
    }

}