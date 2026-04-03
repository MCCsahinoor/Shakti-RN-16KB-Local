import { PLCGetPntrProdListDataProps } from "./PLCGetPntrProdListData";

export interface PLCGetPntrProdListDsProps {
    Key: string;
    Value: PLCGetPntrProdListDataProps[];
}

export class PLCGetPntrProdListDs {
    private readonly Key: string;
    private readonly Value: PLCGetPntrProdListDataProps[];

    constructor(props: PLCGetPntrProdListDsProps) {
        this.Key = props.Key;
        this.Value = props.Value;
    }

    public get KeyItem(): string {
        return this.Key;
    }
}