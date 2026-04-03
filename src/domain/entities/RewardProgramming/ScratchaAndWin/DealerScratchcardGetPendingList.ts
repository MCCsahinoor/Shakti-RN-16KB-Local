import { DealerScratchcardGetPendingDs, DealerScratchcardGetPendingDsProps } from "./DealerScratchcardGetPendingDs";


export interface DealerScratchcardGetPendingListProps {
    UserValid: string;
    NoOfRecord: number;
    Ds: DealerScratchcardGetPendingDsProps[]
}

export class DealerScratchcardGetPendingList {
    private readonly UserValid: string;
    private readonly NoOfRecord: number;
    private readonly Ds: DealerScratchcardGetPendingDsProps[];

    constructor(props: DealerScratchcardGetPendingListProps) {
        this.UserValid = props.UserValid;
        this.NoOfRecord = props.NoOfRecord;
        this.Ds = props.Ds;

    }
    public get DealerScratchcardGetPendingUserValid(): string {
        return this.UserValid;
    }

    public get DealerScratchcardGetPendingNoOfRecord(): number {
        return this.NoOfRecord;
    }

    public get ListDs(): DealerScratchcardGetPendingDs[] {
        return this.Ds.map((item) => new DealerScratchcardGetPendingDs(item as any));
    }

}