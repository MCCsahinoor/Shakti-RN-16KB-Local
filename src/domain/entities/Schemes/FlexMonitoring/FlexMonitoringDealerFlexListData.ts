export interface FlexMonitoringDealerFlexListDataProps {
    depot_code: string,
    depot_name: string,
    dealer_code: string,
    dealer_name: string,
    dlr_tel_no: string,
    status: string,
    scheme_code: string,
    scheme_name: string,
    flex_code: string,
    flex_name: string,
    flex_qty: number,
    redeem_stat: string,
    redeem_date: string,
    dfm_monitoring_id: number,
    remarks: string,
}
export class FlexMonitoringDealerFlexListData {
    private readonly depot_code: string;
    private readonly depot_name: string;
    private readonly dealer_code: string;
    private readonly dealer_name: string;
    private readonly dlr_tel_no: string;
    private readonly status: string;
    private readonly scheme_code: string;
    private readonly scheme_name: string;
    private readonly flex_code: string;
    private readonly flex_name: string;
    private readonly flex_qty: number;
    private readonly redeem_stat: string;
    private readonly redeem_date: string;
    private readonly dfm_monitoring_id: number;
    private readonly remarks: string;

    constructor(props: FlexMonitoringDealerFlexListDataProps) {
        this.depot_code = props.depot_code;
        this.depot_name = props.depot_name;
        this.dealer_code = props.dealer_code;
        this.dealer_name = props.dealer_name;
        this.dlr_tel_no = props.dlr_tel_no;
        this.status = props.status;
        this.scheme_code = props.scheme_code;
        this.scheme_name = props.scheme_name;
        this.flex_code = props.flex_code;
        this.flex_name = props.flex_name;
        this.flex_qty = props.flex_qty;
        this.redeem_stat = props.redeem_stat;
        this.redeem_date = props.redeem_date;
        this.dfm_monitoring_id = props.dfm_monitoring_id;
        this.remarks = props.remarks;
    }

    public get DepotCode(): string {
        return this.depot_code;
    }
    public get DepotName(): string {
        return this.depot_name;
    }

    public get DealerCode(): string {
        return this.dealer_code;
    }
    public get DealerName(): string {
        return this.dealer_name;
    }

    public get DealerTelNo(): string {
        return this.dlr_tel_no;
    }

    public get Status(): string {
        return this.status;
    }

    public get SchemeCode(): string {
        return this.scheme_code;
    }

    public get SchemeName(): string {
        return this.scheme_name;
    }

    public get FlexCode(): string {
        return this.flex_code;
    }

    public get FlexName(): string {
        return this.flex_name;
    }

    public get FlexQty(): number {
        return this.flex_qty;
    }

    public get RedeemStat(): string {
        return this.redeem_stat;
    }

    public get DsToDate(): string {
        return this.redeem_date;
    }
    public get DfmMonitoringId(): number {
        return this.dfm_monitoring_id;
    }
    public get Remarks(): string {
        return this.remarks;
    }

}