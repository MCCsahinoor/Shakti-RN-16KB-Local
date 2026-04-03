export interface GetDashboardSalesInvoiceLevelDataProps {
    dlr_code: string,
    chld_code: string,
    sls_trx_id: number,
    sls_trx_date: string,
    sls_bill_to: number,
    sls_trx_ind: string,
    trx_number: string,
    sls_trx_type: string,
    ty_vol_ltr: number,
    ty_vol_kg: number,
    ty_val: number,
    asOn: string,
    asOnT: string,
    dlr_dealer_name: string,
    despatch_status: string,
    despatch_number: string,
    despatch_date: string,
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

export class GetDashboardSalesInvoiceLevelData {
    private readonly dlr_code: string;
    private readonly chld_code: string;
    private readonly sls_trx_id: number;
    private readonly sls_trx_date: string;
    private readonly sls_bill_to: number;
    private readonly sls_trx_ind: string;
    private readonly trx_number: string;
    private readonly sls_trx_type: string;
    private readonly ty_vol_ltr: number;
    private readonly ty_vol_kg: number;
    private readonly ty_val: number;
    private readonly asOn: string;
    private readonly asOnT: string;
    private readonly dlr_dealer_name: string;
    private readonly despatch_status: string;
    private readonly despatch_number: string;
    private readonly despatch_date: string;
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

    constructor(props: GetDashboardSalesInvoiceLevelDataProps) {
        this.dlr_code = props.dlr_code;
        this.chld_code = props.chld_code;
        this.sls_trx_id = props.sls_trx_id;
        this.sls_trx_date = props.sls_trx_date;
        this.sls_bill_to = props.sls_bill_to;
        this.sls_trx_ind = props.sls_trx_ind;
        this.trx_number = props.trx_number;
        this.sls_trx_type = props.sls_trx_type;
        this.ty_vol_ltr = props.ty_vol_ltr;
        this.ty_vol_kg = props.ty_vol_kg;
        this.ty_val = props.ty_val;
        this.asOn = props.asOn;
        this.asOnT = props.asOnT;
        this.dlr_dealer_name = props.dlr_dealer_name;
        this.despatch_status = props.despatch_status;
        this.despatch_number = props.despatch_number;
        this.despatch_date = props.despatch_date;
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

    public get DlrCode(): string {
        return this.dlr_code;
    }
    public get ChldCode(): string {
        return this.chld_code;
    }
    public get SlsTrxId(): number {
        return this.sls_trx_id;
    }
    public get SlsTrxDate(): string {
        return this.sls_trx_date;
    }
    public get SlsBillTo(): number {
        return this.sls_bill_to;
    }
    public get SlsTrxInd(): string {
        return this.sls_trx_ind;
    }
    public get TrxNumber(): string {
        return this.trx_number;
    }
    public get SlsTrxType(): string {
        return this.sls_trx_type;
    }
    public get TyVolLtr(): number {
        return this.ty_vol_ltr;
    }
    public get TyVolKg(): number {
        return this.ty_vol_kg;
    }
    public get TyVal(): number {
        return this.ty_val;
    }
    public get AsOn(): string {
        return this.asOn;
    }
    public get AsOnT(): string {
        return this.asOnT;
    }
    public get DlrDealerName(): string {
        return this.dlr_dealer_name;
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
    public get IsAppFlag(): string {
        return this.IsApp;
    }
    public get TrxNo(): string {
        return this.TRX_NO;
    }
    public get TrxDate(): string {
        return this.TRX_DATE;
    }
    public get OraOrdNo(): string {
        return this.ORA_ORD_NO;
    }
    public get OraOrdDt(): string {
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
    public get OrdId(): string {
        return this.ORD_ID;
    }
}
