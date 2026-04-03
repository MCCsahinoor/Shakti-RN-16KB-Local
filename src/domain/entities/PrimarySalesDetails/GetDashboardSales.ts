import { GetDashboardSalesDs, GetDashboardSalesDsProps } from "./GetDashboardSalesDs";

export interface GetDashboardSalesProps {
    UserValid: string;
    NoOfRecord: number;
    Ds: GetDashboardSalesDsProps[]
}

export class GetDashboardSales {
    private readonly UserValid: string;
    private readonly NoOfRecord: number;
    private readonly Ds: GetDashboardSalesDsProps[];

    constructor(props: GetDashboardSalesProps) {
        this.UserValid = props.UserValid;
        this.NoOfRecord = props.NoOfRecord;
        this.Ds = props.Ds;
    }
    public get SchemeListUserValid(): string {
        return this.UserValid;
    }

    public get SchemeListNoOfRecord(): number {
        return this.NoOfRecord;
    }

    public get ListDs(): GetDashboardSalesDs[] {
        return this.Ds.map((item) => new GetDashboardSalesDs(item));
    }

}