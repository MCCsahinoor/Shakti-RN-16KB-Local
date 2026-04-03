export interface ITopFiveChequeBounceProps {
    Date: string;
    CBNo: string;
    Description: string;
}

export class TopFiveChequeBounce {
    private readonly Date: string;
    private readonly CBNo: string;
    private readonly Description: string;

    constructor(props: ITopFiveChequeBounceProps) {
        this.Date = props.Date;
        this.CBNo = props.CBNo;
        this.Description = props.Description;
    }

    public get ChequeBounceDate(): string {
        return this.Date;
    }

    public get ChequeBounceNumber(): string {
        return this.CBNo;
    }

    public get ChequeBounceDescription(): string {
        return this.Description;
    }

    public orderCBIntoJSON() {
        const { Date, CBNo, Description } = this;
        return {
            ChequeBounceDate: Date,
            ChequeBounceNumber: CBNo,
            ChequeBounceDescription: Description,
        };
    }


}