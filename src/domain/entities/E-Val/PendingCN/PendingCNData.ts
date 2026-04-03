export interface PendingCNDataProps {
    painter_name: string,
    painter_mobile: string,
    amt: number,
    payment_date: string
}
export class PendingCNData {
    private readonly painter_name: string;
    private readonly painter_mobile: string;
    private readonly amt: number;
    private readonly payment_date: string;

    constructor(props: PendingCNDataProps) {
        this.painter_name = props.painter_name;
        this.painter_mobile = props.painter_mobile;
        this.amt = props.amt;
        this.payment_date = props.payment_date;
    }

    public get PainterName(): string {
        return this.painter_name;
    }
    public get PainterMobile(): string {
        return this.painter_mobile;
    }

    public get Amt(): number {
        return this.amt;
    }

    public get PaymentDate(): string {
        return this.payment_date;
    }

}