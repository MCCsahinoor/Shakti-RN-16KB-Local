export interface ITopFiveDebitNoteProps {
    Date: string;
    DNNo: string;
    Amount: number;
}

export class TopFiveDebitNote {
    private readonly Date: string;
    private readonly DNNo: string;
    private readonly Amount: number;

    constructor(props: ITopFiveDebitNoteProps) {
        this.Date = props.Date;
        this.DNNo = props.DNNo;
        this.Amount = props.Amount;
    }

    public get DebitNoteDate(): string {
        return this.Date;
    }

    public get DebitNoteNumber(): string {
        return this.DNNo;
    }

    public get DebitNoteAmount(): number {
        return this.Amount;
    }

    public orderDNIntoJSON() {
        const { Date, DNNo, Amount } = this;
        return {
            DebitNoteDate: Date,
            DebitNoteNumber: DNNo,
            DebitNoteAmount: Amount,
        };
    }
}
