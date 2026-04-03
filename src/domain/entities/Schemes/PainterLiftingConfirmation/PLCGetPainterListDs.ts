import { PLCGetPainterListDataProps } from "./PLCGetPainterListData";

export interface PLCGetPainterListDsProps {
    Key: string;
    Value: PLCGetPainterListDataProps[];
}

export class PLCGetPainterListDs {
    private readonly Key: string;
    private readonly Value: PLCGetPainterListDataProps[];

    constructor(props: PLCGetPainterListDsProps) {
        this.Key = props.Key;
        this.Value = props.Value;
    }

    public get KeyItem(): string {
        return this.Key;
    }
}