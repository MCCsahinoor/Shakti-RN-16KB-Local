export interface PaymentDueDetailsDataProps {
    dlr_dealer_name: string,
    dvpd_dlr_code: string,
    dvpd_bill_to: number,
    dvpd_trx_id: string,
    dvpd_class: string,
    dvpd_trx_no: number,
    dvpd_trx_date: string,
    dvpd_pmt_due_date: string,
    dvpd_amount: number
}
export class PaymentDueDetailsData {
    private readonly dlr_dealer_name: string;
    private readonly dvpd_dlr_code: string;
    private readonly dvpd_bill_to: number;
    private readonly dvpd_trx_id: string;
    private readonly dvpd_class: string;
    private readonly dvpd_trx_no: number;
    private readonly dvpd_trx_date: string;
    private readonly dvpd_pmt_due_date: string;
    private readonly dvpd_amount: number;

    constructor(props: PaymentDueDetailsDataProps) {
        this.dlr_dealer_name = props.dlr_dealer_name;
        this.dvpd_dlr_code = props.dvpd_dlr_code;
        this.dvpd_bill_to = props.dvpd_bill_to;
        this.dvpd_trx_id = props.dvpd_trx_id;
        this.dvpd_class = props.dvpd_class;
        this.dvpd_trx_no = props.dvpd_trx_no;
        this.dvpd_trx_date = props.dvpd_trx_date;
        this.dvpd_pmt_due_date = props.dvpd_pmt_due_date;
        this.dvpd_amount = props.dvpd_amount;
    }

    public get DlrDealerName(): string {
        return this.dlr_dealer_name;
    }

    public get DvpdDlrCode(): string {
        return this.dvpd_dlr_code;
    }

    public get DvpdBillTo(): number {
        return this.dvpd_bill_to;
    }

    public get DvpdTrxId(): string {
        return this.dvpd_trx_id;
    }

    public get DvpdClass(): string {
        return this.dvpd_class;
    }

    public get DvpdTrxNo(): number {
        return this.dvpd_trx_no;
    }

    public get DvpdTrxDate(): string {
        return this.dvpd_trx_date;
    }

    public get DvpdPmtDueDate(): string {
        return this.dvpd_pmt_due_date;
    }

    public get DvpdAmount(): number {
        return this.dvpd_amount;
    }

}