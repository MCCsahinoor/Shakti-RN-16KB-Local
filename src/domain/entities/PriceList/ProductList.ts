
import { ProductListDs, ProductListDsProps } from './ProductListDs';

export interface ProductListProps {
    UserValid: string;
    NoOfRecord: number;
    Ds: ProductListDsProps[]
}

export class ProductList {
    private readonly UserValid: string;
    private readonly NoOfRecord: number;
    private readonly Ds: ProductListDsProps[];

    constructor(props: ProductListProps) {
        this.UserValid = props.UserValid;
        this.NoOfRecord = props.NoOfRecord;
        this.Ds = props.Ds;
    }
    public get PriceCategoryUserValid(): string {
        return this.UserValid;
    }

    public get PriceCategoryNoOfRecord(): number {
        return this.NoOfRecord;
    }


    public get PriceCategoryDs(): any[] {
        return this.Ds.map((item: ProductListDsProps) => {
            return new ProductListDs(item);
        });
    }
}
