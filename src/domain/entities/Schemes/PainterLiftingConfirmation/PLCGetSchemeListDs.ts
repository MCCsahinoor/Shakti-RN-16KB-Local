import { PLCGetSchemeListDataProps } from "./PLCGetSchemeListData";


export interface PLCGetSchemeListDsProps {
    Key: string;
    Value: PLCGetSchemeListDataProps[];
}

export class PLCGetSchemeListDs {
    private readonly Key: string;
    private readonly Value: PLCGetSchemeListDataProps[];

    constructor(props: PLCGetSchemeListDsProps) {
        this.Key = props.Key;
        this.Value = props.Value;
    }

    public get KeyItem(): string {
        return this.Key;
    }
}