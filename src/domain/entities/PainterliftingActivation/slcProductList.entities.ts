export interface I_slcProductList_ValueResponse {
    product_code:    string;
    product_name:    string;
    product_vol:     number;
    trx_id:          string;
    approval_status: string;
    painter_code:    string;
    painter_guid:    string;
    painter_name:    string;
    painter_mobile:  string;
    token_code: string;
    trx_date: string;
}

export class sclProductListEntity {
    private readonly product_code: string;
    private readonly productName: string;
    private readonly productVol: number;
    private readonly trxId: string;
    private readonly approvalStatus: string;
    private readonly painterCode: string;
    private readonly painterGuid: string;
    private readonly painterName: string;
    private readonly painterMobile: string;
    private readonly tokenCode: string;
    private readonly trxDate: string;

    constructor(props: I_slcProductList_ValueResponse) {
        this.product_code = props.product_code;
        this.productName = props.product_name;
        this.productVol = props.product_vol;
        this.trxId = props.trx_id;
        this.approvalStatus = props.approval_status;
        this.painterCode = props.painter_code;
        this.painterGuid = props.painter_guid;
        this.painterName = props.painter_name;
        this.painterMobile = props.painter_mobile;
        this.tokenCode = props.token_code;
        this.trxDate = props.trx_date;
    }

    public get ProductCode(): string {
        return this.product_code;
    }
    public get ProductName(): string {
        return this.productName;
    }
    public get ProductVol(): number {
        return this.productVol;
    }
    public get TrxId(): string {
        return this.trxId;
    }
    public get ApprovalStatus(): string {
        return this.approvalStatus;
    }
    public get PainterCode(): string {
        return this.painterCode;
    }
    public get PainterGuid(): string {
        return this.painterGuid;
    }
    public get PainterName(): string {
        return this.painterName;
    }
    public get PainterMobile(): string {
        return this.painterMobile;
    }
    public get TokenCode(): string {
        return this.tokenCode;
    }
    public get TrxDate(): string {
        return this.trxDate;
    }
}