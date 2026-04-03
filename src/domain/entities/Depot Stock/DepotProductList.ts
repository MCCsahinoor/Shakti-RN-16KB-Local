

import { DepotProductListDs, DepotProductListDsProps } from "./DepotProductDs";


export interface DepotProductListProps {
    UserValid: string;
    NoOfRecord: number;
    Ds:DepotProductListDsProps[]
}

export class DepotProductList {
    private readonly UserValid: string;
    private readonly NoOfRecord: number;
    private readonly Ds: DepotProductListDsProps[];

    constructor(props: DepotProductListProps) {
        this.UserValid = props.UserValid;
        this.NoOfRecord = props.NoOfRecord;
        this.Ds = props.Ds;
    }
    public get DepotProductUserValid(): string {
        return this.UserValid;
    }

    public get DepotProductNoOfRecord(): number {
        return this.NoOfRecord;
    }

      public get DepotProductDs(): any[] {
            return this.Ds.map((item: DepotProductListDsProps) => {
                return new DepotProductListDs(item);
            });
        }
    }