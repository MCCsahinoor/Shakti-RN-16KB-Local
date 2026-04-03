import { PLCGetPainterListDataProps } from "./PLCGetPainterListData";
import { PLCGetSchmProdListDataProps } from "./PLCGetSchmProdListData";

export interface PLCGetSchmProdListDsProps {
    Key: string;
    Value: PLCGetSchmProdListDataProps[];
}

export class PLCGetSchmProdListDs {
    private readonly Key: string;
    private readonly Value: PLCGetSchmProdListDataProps[];

    constructor(props: PLCGetSchmProdListDsProps) {
        this.Key = props.Key;
        this.Value = props.Value;
    }

    public get KeyItem(): string {
        return this.Key;
    }
}