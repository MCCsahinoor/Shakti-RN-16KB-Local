import { ShadeListDataProps } from "./ShadeListData";
import { ShadeListDs, ShadeListDsProps } from "./ShadeListDs";

export interface ShadeListProps {
    UserValid: string;
    NoOfRecord: number;
    Ds: ShadeListDsProps[]
}

export class ShadeLisList {
    private readonly UserValid: string;
    private readonly NoOfRecord: number;
    private readonly Ds: ShadeListDsProps[];

    constructor(props: ShadeListProps) {
        this.UserValid = props.UserValid;
        this.NoOfRecord = props.NoOfRecord;
        this.Ds = props.Ds;
    }
    public get StockShadeUserValid(): string {
        return this.UserValid;
    }

    public get StockShadeNoOfRecord(): number {
        return this.NoOfRecord;
    }


    public get StockShadeDs(): any[] {
        return this.Ds.map((item: ShadeListDsProps) => {
            return new ShadeListDs(item);
        });
    }
}
