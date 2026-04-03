import { PendingCNDataProps } from "./PendingCNData";

export interface PendingCNDsProps {
    Key: string;
    Value: PendingCNDataProps[];
}

export class PendingCNDs {
    private readonly Key: string;
    private readonly Value: PendingCNDataProps[];

    constructor(props: PendingCNDsProps) {
        this.Key = props.Key;
        this.Value = props.Value;
    }

    public get KeyItem(): string {
        return this.Key;
    }
}