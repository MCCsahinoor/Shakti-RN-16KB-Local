export interface IOutStandingDetailsListData {
    os_class: string;
    os_trx_no: string;
    os_trx_date: string;
    os_amount: number;
    os_age: number;
    asOn: string;
    dlr_dealer_name: string;
    trx_ind: string;
}


export class OutStandingDetailsList {
    private readonly os_class: string;
    private readonly os_trx_no: string;
    private readonly os_trx_date: string;
    private readonly os_amount: number;
    private readonly os_age: number;
    private readonly asOn: string;
    private readonly dlr_dealer_name: string;
    private readonly trx_ind: string;

    constructor(props: IOutStandingDetailsListData) {
        this.os_class = props.os_class;
        this.os_trx_no = props.os_trx_no;
        this.os_trx_date = props.os_trx_date;
        this.os_amount = props.os_amount;
        this.os_age = props.os_age;
        this.asOn = props.asOn;
        this.dlr_dealer_name = props.dlr_dealer_name;
        this.trx_ind = props.trx_ind;
    }

    public get OSClass(): string {
        return this.os_class;
    }

    public get TransactionNo(): string {
        return this.os_trx_no;
    }

    public get TransactionDate(): string {
        return this.os_trx_date;
    }

    public get Amount(): number {
        return this.os_amount;
    }

    public get Age(): number {
        return this.os_age;
    }

    public get AsOnDate(): string {
        return this.asOn;
    }

    public get DealerName(): string {
        return this.dlr_dealer_name;
    }

    public get TransactionIndicator(): string {
        return this.trx_ind;
    }
}


export interface IOutStandingListPageIgnation {
    page_no_desc: string;
    remaining_page: number;
    tot_amt: number;

}


export class OutStandingListPageIgnation {

    private readonly page_no_desc: string;
    private readonly remaining_page: number;
    private readonly tot_amt: number;

    constructor(prop: IOutStandingListPageIgnation) {

        this.page_no_desc = prop.page_no_desc;
        this.remaining_page = prop.remaining_page;
        this.tot_amt = prop.tot_amt
    }



    public get pageNoDescription(): string {
        return this.page_no_desc
    }

    public get remainingPage(): number {
        return this.remaining_page
    }

    public get totalAmount(): number {
        return this.tot_amt
    }

}