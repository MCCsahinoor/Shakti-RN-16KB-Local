import { ShadeListDataProps } from "./ShadeListData";


export interface ShadeListDsProps {
    Key: string;
    Value: ShadeListDataProps[];
}

export class ShadeListDs {
    private readonly Key: string;
    private readonly Value: ShadeListDataProps[];

    constructor(props: ShadeListDsProps) {
        this.Key = props.Key;
        this.Value = props.Value;
    }

    public get KeyItem(): string {
        return this.Key;
    }
}