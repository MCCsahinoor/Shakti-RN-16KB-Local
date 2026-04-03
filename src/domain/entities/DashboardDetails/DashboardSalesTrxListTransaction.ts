export interface IDashboardSalesTrxListTransaction {
    amount_due_original: number,
    trx_class: string,
    trx_number: string,
    trx_dt: string,
    trx_desc1: string,
    trx_desc2: string,
    trx_type_name: string,
    trx_dlr: string,
    trx_inv_id: string,
    trx_vol_ltr: string,
    trx_vol_kg: string,
    trx_bill_to: string,
    despatch_status: string,
    despatch_number: string,
    despatch_date: string,
    sls_trx_ind: string,
    IsApp: string,
    TRX_NO: string,
    TRX_DATE: string,
    ORA_ORD_NO: string,
    ORA_ORD_DT: string,
    pushed_date: string,
    booked_date: string,
    order_placed_date: string,
    cancelled_date: string,
    mood_cancelled_flag: string,
    ORD_ID: string
}

export class DashboardSalesTrxListTransaction {
    private readonly amount_due_original: number;
    private readonly trx_class: string;
    private readonly trx_number: string;
    private readonly trx_dt: string;
    private readonly trx_desc1: string;
    private readonly trx_desc2: string;
    private readonly trx_type_name: string;
    private readonly trx_dlr: string;
    private readonly trx_inv_id: string;
    private readonly trx_vol_ltr: string;
    private readonly trx_vol_kg: string;
    private readonly trx_bill_to: string;
    private readonly despatch_status: string;
    private readonly despatch_number: string;
    private readonly despatch_date: string;
    private readonly sls_trx_ind: string;
    private readonly IsApp: string;
    private readonly TRX_NO: string;
    private readonly TRX_DATE: string;
    private readonly ORA_ORD_NO: string;
    private readonly ORA_ORD_DT: string;
    private readonly pushed_date: string;
    private readonly booked_date: string;
    private readonly order_placed_date: string;
    private readonly cancelled_date: string;
    private readonly mood_cancelled_flag: string;
    private readonly ORD_ID: string;

    constructor(props: IDashboardSalesTrxListTransaction) {
        this.amount_due_original = props.amount_due_original;
        this.trx_class = props.trx_class;
        this.trx_number = props.trx_number;
        this.trx_dt = props.trx_dt;
        this.trx_desc1 = props.trx_desc1;
        this.trx_desc2 = props.trx_desc2;
        this.trx_type_name = props.trx_type_name;
        this.trx_dlr = props.trx_dlr;
        this.trx_inv_id = props.trx_inv_id;
        this.trx_vol_ltr = props.trx_vol_ltr;
        this.trx_vol_kg = props.trx_vol_kg;
        this.trx_bill_to = props.trx_bill_to;
        this.despatch_status = props.despatch_status;
        this.despatch_number = props.despatch_number;
        this.despatch_date = props.despatch_date;
        this.sls_trx_ind = props.sls_trx_ind;
        this.IsApp = props.IsApp;
        this.TRX_NO = props.TRX_NO;
        this.TRX_DATE = props.TRX_DATE;
        this.ORA_ORD_NO = props.ORA_ORD_NO;
        this.ORA_ORD_DT = props.ORA_ORD_DT;
        this.pushed_date = props.pushed_date;
        this.booked_date = props.booked_date;
        this.order_placed_date = props.order_placed_date;
        this.cancelled_date = props.cancelled_date;
        this.mood_cancelled_flag = props.mood_cancelled_flag;
        this.ORD_ID = props.ORD_ID;
    }

    public get AmountDueOriginal(): number {
        return this.amount_due_original;
    }

    public get TrxClass(): string {
        return this.trx_class;
    }

    public get TrxNumber(): string {
        return this.trx_number;
    }

    public get TrxDt(): string {
        return this.trx_dt;
    }

    public get TrxDesc1(): string {
        return this.trx_desc1;
    }

    public get TrxDesc2(): string {
        return this.trx_desc2;
    }

    public get TrxTypeName(): string {
        return this.trx_type_name;
    }

    public get TrxDlr(): string {
        return this.trx_dlr;
    }

    public get TrxInvId(): string {
        return this.trx_inv_id;
    }

    public get TrxVolLtr(): string {
        return this.trx_vol_ltr;
    }

    public get TrxVolKg(): string {
        return this.trx_vol_kg;
    }

    public get TrxBillTo(): string {
        return this.trx_bill_to;
    }

    public get DespatchStatus(): string {
        return this.despatch_status;
    }

    public get DespatchNumber(): string {
        return this.despatch_number;
    }

    public get DespatchDate(): string {
        return this.despatch_date;
    }

    public get SlsTrxInd(): string {
        return this.sls_trx_ind;
    }

    public get IsAppp(): string {
        return this.IsApp;
    }

    public get TRXNO(): string {
        return this.TRX_NO;
    }

    public get TRXDATE(): string {
        return this.TRX_DATE;
    }

    public get ORAORDNO(): string {
        return this.ORA_ORD_NO;
    }

    public get ORAORDDT(): string {
        return this.ORA_ORD_DT;
    }

    public get PushedDate(): string {
        return this.pushed_date;
    }

    public get BookedDate(): string {
        return this.booked_date;
    }

    public get OrderPlacedDate(): string {
        return this.order_placed_date;
    }

    public get CancelledDate(): string {
        return this.cancelled_date;
    }

    public get MoodCancelledFlag(): string {
        return this.mood_cancelled_flag;
    }

    public get ORDID(): string {
        return this.ORD_ID;
    }
}
