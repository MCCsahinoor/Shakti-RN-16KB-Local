import { GetDashboardSalesDataProps } from "./GetDashboardSalesData";

export interface GetDashboardSalesDsProps {
    Key: string;
    Value: GetDashboardSalesDataProps[];
}

export class GetDashboardSalesDs {
    private readonly Key: string;
    private readonly Value: GetDashboardSalesDataProps[];

    constructor(props: GetDashboardSalesDsProps) {
        this.Key = props.Key;
        this.Value = props.Value;
    }

    public get KeyItem(): string {
        return this.Key;
    }
}