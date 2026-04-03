export interface ITopFiveCreditNoteProps {
    Date: string;
    CNNo: string;
    Amount: number;
}

export class TopFiveCreditNote {
    private readonly Date: string;
    private readonly CNNo: string;
    private readonly Amount: number;

    constructor(props: ITopFiveCreditNoteProps) {
        this.Date = props.Date;
        this.CNNo = props.CNNo;
        this.Amount = props.Amount;
    }

    public get CreditNoteDate(): string {
        return this.Date;
    }

    public get CreditNoteNumber(): string {
        return this.CNNo;
    }

    public get CreditNoteAmount(): number {
        return this.Amount;
    }

    public orderCNIntoJSON() {
        const { Date, CNNo, Amount } = this;
        return {
            CreditNoteDate: Date,
            CreditNoteNumber: CNNo,
            CreditNoteAmount: Amount,
        };
    }
}