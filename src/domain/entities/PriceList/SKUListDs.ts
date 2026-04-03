import { SKUListDataProps } from "./SKUListData";




export interface SKUListDsProps {
    Key: string;
    Value: SKUListDataProps[];
}

export class SKUListDs {
    private readonly Key: string;
    private readonly Value: SKUListDataProps[];

    constructor(props: SKUListDsProps) {
        this.Key = props.Key;
        this.Value = props.Value;
    }

    public get KeyItem(): string {
        return this.Key;
    }
}