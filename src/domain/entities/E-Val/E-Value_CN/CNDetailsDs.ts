import { CNDetailsDataProps } from "./CNDetailsData";

export interface CNDetailsDsProps {
    Key: string;
    Value: CNDetailsDataProps[];
}

export class CNDetailsDs {
    private readonly Key: string;
    private readonly Value: CNDetailsDataProps[];

    constructor(props: CNDetailsDsProps) {
        this.Key = props.Key;
        this.Value = props.Value;
    }

    public get KeyItem(): string {
        return this.Key;
    }
}