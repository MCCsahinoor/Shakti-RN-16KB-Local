import { ShadeDetailsProps } from "./ShadeDetails";


export interface PriceShadeDetailsProps {
    Key: string,
    Value: ShadeDetailsProps[]
}

export class PriceShadeDetails {

    private readonly Key: string;
    private readonly Value: ShadeDetailsProps[]


    constructor(props: PriceShadeDetailsProps) {
        this.Key = props.Key;
        this.Value = props.Value;

    }

    public get KeyItem(): string {
        return this.Key;
    }
    // public get CategoryDs(): any[] {
    //     return this.Ds.map((item: DetailsDesc) => {
    //         return new Details(item);
    //     });

    // }

}