export interface IPayment {
    Date: string;
    PaymentNo: string;
    Amount: number;
    Description: string;
}

export class TopFivePayment {
    private readonly Date: string;
    private readonly PaymentNo: string;
    private readonly Amount: number;
    private readonly Description: string;

    constructor(props: IPayment) {
        this.Date = props.Date;
        this.PaymentNo = props.PaymentNo;
        this.Amount = props.Amount;
        this.Description = props.Description;
    }

    public get PaymentDate(): string {
        return this.Date;
    }

    public get PaymentNumber(): string {
        return this.PaymentNo;
    }

    public get PaymentAmount(): number {
        return this.Amount;
    }

    public get PaymentDescription(): string {
        return this.Description;
    }

    public orderPaymentsIntoJSON() {
        const { Date, PaymentNo, Amount, Description } = this;
        return {
            PaymentDate: Date,
            PaymentNumber: PaymentNo,
            PaymentAmount: Amount,
            PaymentDescription: Description
        };
    }
}