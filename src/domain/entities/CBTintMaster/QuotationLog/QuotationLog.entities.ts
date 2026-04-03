export interface IQuotationLogValue {
    eh_id: string;
    eh_cust_name: string;
    eh_cust_mobile: string;
    eh_date: string;
    sku_cnt: string;
}


export class QuotationLog {
    private readonly eh_id: string;
    private readonly eh_cust_name: string;
    private readonly eh_cust_mobile: string;
    private readonly eh_date: string;
    private readonly sku_cnt: string;

    constructor(props: IQuotationLogValue) {
        this.eh_id = props.eh_id;
        this.eh_cust_name = props.eh_cust_name;
        this.eh_cust_mobile = props.eh_cust_mobile;
        this.eh_date = props.eh_date;
        this.sku_cnt = props.sku_cnt;
    }

    public get EhId(): string {
        return this.eh_id;
    }

    public get EhCustName(): string {
        return this.eh_cust_name;
    }

    public get EhCustMobile(): string {
        return this.eh_cust_mobile;
    }

    public get EhDate(): string {
        return this.eh_date;
    }

    public get SkuCount(): string {
        return this.sku_cnt;
    }

}