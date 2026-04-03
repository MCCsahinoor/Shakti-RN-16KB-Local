import { DealerScratchcardGetPendingDataProps } from "./DealerScratchcardGetPendingData";

export interface DealerScratchcardGetPendingDsProps {
    Key: string;
    Value: DealerScratchcardGetPendingDataProps[];
}

export class DealerScratchcardGetPendingDs {
    private readonly Key: string;
    private readonly Value: DealerScratchcardGetPendingDataProps[];

    constructor(props: DealerScratchcardGetPendingDsProps) {
        this.Key = props.Key;
        this.Value = props.Value;
    }

    public get KeyItem(): string {
        return this.Key;
    }
}