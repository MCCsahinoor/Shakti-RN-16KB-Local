import { GetLovDetailsDataProps } from "./GetLovDetailsData";

export interface GetLovDetailsDsProps {
    Key: string;
    Value: GetLovDetailsDataProps[];
}

export class GetLovDetailsDs {
    private readonly Key: string;
    private readonly Value: GetLovDetailsDataProps[];

    constructor(props: GetLovDetailsDsProps) {
        this.Key = props.Key;
        this.Value = props.Value;
    }

    public get KeyItem(): string {
        return this.Key;
    }
}