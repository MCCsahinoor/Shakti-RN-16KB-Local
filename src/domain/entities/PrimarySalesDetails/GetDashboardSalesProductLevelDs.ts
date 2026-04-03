import { GetDashboardSalesProductLevelDataProps } from "./GetDashboardSalesProductLevelData";

export interface GetDashboardSalesProductLevelDsProps {
    Key: string;
    Value: GetDashboardSalesProductLevelDataProps[];
}

export class GetDashboardSalesProductLevelDs {
    private readonly Key: string;
    private readonly Value: GetDashboardSalesProductLevelDataProps[];

    constructor(props: GetDashboardSalesProductLevelDsProps) {
        this.Key = props.Key;
        this.Value = props.Value;
    }

    public get KeyItem(): string {
        return this.Key;
    }
}