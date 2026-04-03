import { SKUListDs, SKUListDsProps } from "./SKUListDs";


export interface SKUListProps {
    UserValid: string;
    NoOfRecord: number;
    Ds: SKUListDsProps[]
}

export class SKUList {
    private readonly UserValid: string;
    private readonly NoOfRecord: number;
    private readonly Ds: SKUListDsProps[];

    constructor(props: SKUListProps) {
        this.UserValid = props.UserValid;
        this.NoOfRecord = props.NoOfRecord;
        this.Ds = props.Ds;
    }
    public get SKUListUserValid(): string {
        return this.UserValid;
    }

    public get SKUListNoOfRecord(): number {
        return this.NoOfRecord;
    }


    public get SKUListDs(): any[] {
        return this.Ds.map((item: SKUListDsProps) => {
            return new SKUListDs(item);
        });
    }
}
