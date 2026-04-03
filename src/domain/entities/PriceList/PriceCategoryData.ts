import { PriceCategoryImage } from "./PriceCategoryImage"




export interface PriceCategoryDataProps {
    Key: string,
    value: PriceCategoryImage[]

}



export class PriceCategoryData {
    private readonly Key: string;
    private readonly Value: PriceCategoryImage[]


    constructor(props: PriceCategoryDataProps) {
        this.Key = props.Key;
        this.Value = props.value;

    }

    public get KeyItem(): string {
        return this.Key;
    }
}

