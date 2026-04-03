
import { ProductListDataProps } from './ProductListData';

export interface ProductListDsProps {
    Key: string;
    Value: ProductListDataProps[];
}

export class ProductListDs {
    private readonly Key: string;
    private readonly Value: ProductListDataProps[];

    constructor(props: ProductListDsProps) {
        this.Key = props.Key;
        this.Value = props.Value;
    }

    public get KeyItem(): string {
        return this.Key;
    }
}