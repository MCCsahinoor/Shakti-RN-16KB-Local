




import { DepotProductListDs, DepotProductListDsProps } from "./DepotProductDs";
import { DepotSkuListDs, DepotSkuListDsProps } from "./DepotSKUDs";


export interface DepotSkuListProps {
    UserValid: string;
    NoOfRecord: number;
    Ds: DepotSkuListDsProps[]
}

export class DepotSkuList {
    private readonly UserValid: string;
    private readonly NoOfRecord: number;
    private readonly Ds:  DepotSkuListDsProps[];

    constructor(props: DepotSkuListProps) {
        this.UserValid = props.UserValid;
        this.NoOfRecord = props.NoOfRecord;
        this.Ds = props.Ds;
    }
    public get DepotSkuUserValid(): string {
        return this.UserValid;
    }

    public get DepotSkuNoOfRecord(): number {
        return this.NoOfRecord;
    }

      public get DepotSkuDs(): any[] {
            return this.Ds.map((item: DepotSkuListDsProps) => {
                return new DepotSkuListDs(item);
            });
        }
    }