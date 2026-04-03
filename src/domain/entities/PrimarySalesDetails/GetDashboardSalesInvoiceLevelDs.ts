import { GetDashboardSalesInvoiceLevelDataProps } from "./GetDashboardSalesInvoiceLevelData";

export interface GetDashboardSalesInvoiceLevelDsProps {
    Key: string;
    Value: GetDashboardSalesInvoiceLevelDataProps[];
}

export class GetDashboardSalesInvoiceLevelDs {
    private readonly Key: string;
    private readonly Value: GetDashboardSalesInvoiceLevelDataProps[];

    constructor(props: GetDashboardSalesInvoiceLevelDsProps) {
        this.Key = props.Key;
        this.Value = props.Value;
    }

    public get KeyItem(): string {
        return this.Key;
    }
}