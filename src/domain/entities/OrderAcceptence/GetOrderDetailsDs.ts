import { GetOrderDetailsDataProps } from "./GetOrderDetailsData";

export interface GetOrderDetailsDsProps {
    Key: string;
    Value: GetOrderDetailsDataProps[];
}

export class GetOrderDetailsDs {
    private readonly Key: string;
    private readonly Value: GetOrderDetailsDataProps[];

    constructor(props: GetOrderDetailsDsProps) {
        this.Key = props.Key;
        this.Value = props.Value;
    }

    public get KeyItem(): string {
        return this.Key;
    }
}