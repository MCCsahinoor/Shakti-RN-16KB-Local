import { GetDealerScratchcardGetConsumedDs, GetDealerScratchcardGetConsumedDsProps } from "./GetDealerScratchcardGetConsumedDs";

export interface GetDealerScratchcardGetConsumedListProps {
    UserValid: string;
    NoOfRecord: number;
    Ds: GetDealerScratchcardGetConsumedDsProps[];
}

export class GetDealerScratchcardGetConsumedList {
    private readonly UserValid: string;
    private readonly NoOfRecord: number;
    private readonly Ds: GetDealerScratchcardGetConsumedDsProps[];

    constructor(props: GetDealerScratchcardGetConsumedListProps) {
        this.UserValid = props.UserValid;
        this.NoOfRecord = props.NoOfRecord;
        this.Ds = props.Ds;

    }
    public get PendingCNUserValid(): string {
        return this.UserValid;
    }

    public get PendingCNNoOfRecord(): number {
        return this.NoOfRecord;
    }

    public get ListDs(): GetDealerScratchcardGetConsumedDs[] {
        return this.Ds.map((item) => new GetDealerScratchcardGetConsumedDs(item as any));
    }

}