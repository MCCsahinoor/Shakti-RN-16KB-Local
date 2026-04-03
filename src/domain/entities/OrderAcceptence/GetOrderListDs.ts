import { GetOrderListDataProps } from "./GetOrderListData";

export interface GetOrderListDsProps {
    Key: string;
    Value: GetOrderListDataProps[];
}

export class GetOrderListDs {
    private readonly Key: string;
    private readonly Value: GetOrderListDataProps[];

    constructor(props: GetOrderListDsProps) {
        this.Key = props.Key;
        this.Value = props.Value;
    }

    public get KeyItem(): string {
        return this.Key;
    }
}