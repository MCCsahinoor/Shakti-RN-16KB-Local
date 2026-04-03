import { PendingCNListDataProps } from "./PendingCNListData";

export interface PendingCNListDsProps {
    Key: string;
    Value: PendingCNListDataProps[];
}

export class PendingCNListDs {
    private readonly Key: string;
    private readonly Value: PendingCNListDataProps[];

    constructor(props: PendingCNListDsProps) {
        this.Key = props.Key;
        this.Value = props.Value;
    }

    public get KeyItem(): string {
        return this.Key;
    }
}