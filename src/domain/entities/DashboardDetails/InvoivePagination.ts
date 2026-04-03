export interface IInvoivePagination {
    page_no_desc: string;
    remaining_page: number;
    tot_amt: string;
    tot_ltr: string;
    tot_kg: string;
}

export class InvoivePagination {
    private readonly page_no_desc: string;
    private readonly remaining_page: number;
    private readonly tot_amt: string;
    private readonly tot_ltr: string;
    private readonly tot_kg: string;

    constructor(props: IInvoivePagination) {
        this.page_no_desc = props.page_no_desc;
        this.remaining_page = props.remaining_page;
        this.tot_amt = props.tot_amt;
        this.tot_ltr = props.tot_ltr;
        this.tot_kg = props.tot_kg;
    }

    public get PageDescription(): string {
        return this.page_no_desc;
    }

    public get RemainingPages(): number {
        return this.remaining_page;
    }

    public get TotalAmount(): string {
        return this.tot_amt;
    }

    public get TotLtr(): string {
        return this.tot_ltr;
    }

    public get TotKg(): string {
        return this.tot_kg;
    }


}
