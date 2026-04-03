import { GetDealerScratchcardGetConsumedDataProps } from "./GetDealerScratchcardGetConsumedData";

export interface GetDealerScratchcardGetConsumedDsProps {
    Key: string;
    Value: GetDealerScratchcardGetConsumedDataProps[];
}

export class GetDealerScratchcardGetConsumedDs {
    private readonly Key: string;
    private readonly Value: GetDealerScratchcardGetConsumedDataProps[];

    constructor(props: GetDealerScratchcardGetConsumedDsProps) {
        this.Key = props.Key;
        this.Value = props.Value;
    }

    public get KeyItem(): string {
        return this.Key;
    }
}