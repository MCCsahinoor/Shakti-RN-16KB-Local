export interface IgetAccessoriesReqListValue {
    painter_code:   string;
    painter_name:   string;
    painter_mobile: string;
    cnt_total:      number;
    cnt_pending:    number;
    cnt_approved:   number;
    cnt_rejected: number;
    painter_guid: string;
}


export class AccessoriesReqListEntity {
    private readonly painterCode: string;
    private readonly painterName: string;
    private readonly painterMobile: string;
    private readonly cntTotal: number;
    private readonly cntPending: number;
    private readonly cntApproved: number;
    private readonly cntRejected: number;
    private readonly painterGuid: string;

    constructor(props: IgetAccessoriesReqListValue) {
        this.painterCode = props.painter_code;
        this.painterName = props.painter_name;
        this.painterMobile = props.painter_mobile;
        this.cntTotal = props.cnt_total;
        this.cntPending = props.cnt_pending;
        this.cntApproved = props.cnt_approved;
        this.cntRejected = props.cnt_rejected;
        this.painterGuid = props.painter_guid;
    }
    public get PainterCode(): string {
        return this.painterCode;
    }
    public get PainterName(): string {
        return this.painterName;
    }
    public get PainterMobile(): string {
        return this.painterMobile;
    }
    public get CntTotal(): number {
        return this.cntTotal;
    }
    public get CntPending(): number {
        return this.cntPending;
    }
    public get CntApproved(): number {
        return this.cntApproved;
    }
    public get CntRejected(): number {
        return this.cntRejected;
    }
    public get PainterGuid(): string {
        return this.painterGuid;
    }
}