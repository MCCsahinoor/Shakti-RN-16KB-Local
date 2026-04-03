
import { PriceCategoryData, PriceCategoryDataProps } from './PriceCategoryData'


export interface PriceCategoryList {
    UserValid: string[],
    NoOfRecord: number,
    Ds: PriceCategoryDataProps[]
}


export class PriceCategory {
    private readonly UserValid: string[];
    private readonly NoOfRecord: number;
    private readonly Ds: PriceCategoryDataProps[];

    constructor(props: PriceCategoryList) {
        this.UserValid = props.UserValid;
        this.NoOfRecord = props.NoOfRecord;
        this.Ds = props.Ds;
    }
    public get PriceCategoryUserValid(): string[] {
        return this.UserValid;
    }

    public get PriceCategoryNoOfRecord(): number {
        return this.NoOfRecord;
    }

    public get PriceCategoryDs(): any[] {
        return this.Ds.map((item: PriceCategoryDataProps) => {
            return new PriceCategoryData(item);
        });
    }

}