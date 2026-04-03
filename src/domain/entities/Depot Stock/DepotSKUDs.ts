import { DepotSkuDataProps } from "./DepotSKUData";




export interface DepotSkuListDsProps {
    Key: string;
    Value: DepotSkuDataProps[];
}

export class DepotSkuListDs {
    private readonly Key: string;
    private readonly Value: DepotSkuDataProps[];

    constructor(props: DepotSkuListDsProps) {
        this.Key = props.Key;
        this.Value = props.Value;
    }

    public get KeyItem(): string {
        return this.Key;
    }
}