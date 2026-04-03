import { DisplaySchemeListDataProps } from "./DisplaySchemeListData";


export interface DisplaySchemeListDsProps {
    Key: string;
    Value: DisplaySchemeListDataProps[];
}

export class DisplaySchemeListDs {
    private readonly Key: string;
    private readonly Value: DisplaySchemeListDataProps[];

    constructor(props: DisplaySchemeListDsProps) {
        this.Key = props.Key;
        this.Value = props.Value;
    }

    public get KeyItem(): string {
        return this.Key;
    }
}