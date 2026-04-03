import { CNListVrDataProps } from "./CNListVrData";

export interface CNListVrDsProps {
    Key: string;
    Value: CNListVrDataProps[];
}

export class CNListVrDs {
    private readonly Key: string;
    private readonly Value: CNListVrDataProps[];

    constructor(props: CNListVrDsProps) {
        this.Key = props.Key;
        this.Value = props.Value;
    }

    public get KeyItem(): string {
        return this.Key;
    }
}