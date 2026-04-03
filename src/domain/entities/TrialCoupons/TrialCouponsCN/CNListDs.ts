import { CNListDataProps } from "./CNListData";


export interface CNListDsProps {
    Key: string;
    Value: CNListDataProps[];
}

export class CNListDs {
    private readonly Key: string;
    private readonly Value: CNListDataProps[];

    constructor(props: CNListDsProps) {
        this.Key = props.Key;
        this.Value = props.Value;
    }

    public get KeyItem(): string {
        return this.Key;
    }
}