// import { DepotProductDataProps, ProductDataProps } from "./DepotProductData";

import { DepotProductDataProps } from "./DepotProductData";






export interface DepotProductListDsProps {
    Key: string;
    Value: DepotProductDataProps[];
}

export class DepotProductListDs {
    private readonly Key: string;
    private readonly Value: DepotProductDataProps[];

    constructor(props: DepotProductListDsProps) {
        this.Key = props.Key;
        this.Value = props.Value;
    }

    public get KeyItem(): string {
        return this.Key;
    }
}