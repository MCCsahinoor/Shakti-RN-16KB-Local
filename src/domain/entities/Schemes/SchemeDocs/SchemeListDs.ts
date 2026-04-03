import { SchemeListDataProps } from "./SchemeListData";


export interface SchemeListDsProps {
    Key: string;
    Value: SchemeListDataProps[];
}

export class SchemeListDs {
    private readonly Key: string;
    private readonly Value: SchemeListDataProps[];

    constructor(props:  SchemeListDsProps) {
        this.Key = props.Key;
        this.Value = props.Value;
    }

    public get KeyItem(): string {
        return this.Key;
    }
}