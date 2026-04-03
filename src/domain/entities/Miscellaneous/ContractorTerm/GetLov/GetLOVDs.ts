import { GetLOVDataProps } from "./GetLOVData";

export interface GetLOVDsProps {
    Key: string;
    Value: GetLOVDataProps[];
}

export class GetLOVDs {
    private readonly Key: string;
    private readonly Value: GetLOVDataProps[];

    constructor(props: GetLOVDsProps) {
        this.Key = props.Key;
        this.Value = props.Value;
    }

    public get KeyItem(): string {
        return this.Key;
    }
}