import { GetDashboardSalesProductLevelDs, GetDashboardSalesProductLevelDsProps } from "./GetDashboardSalesProductLevelDs";

export interface GetDashboardSalesProductLevelProps {
    UserValid: string;
    NoOfRecord: number;
    Ds: GetDashboardSalesProductLevelDsProps[]
}

export class GetDashboardSales {
    private readonly UserValid: string;
    private readonly NoOfRecord: number;
    private readonly Ds: GetDashboardSalesProductLevelDsProps[];

    constructor(props: GetDashboardSalesProductLevelProps) {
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

    public get ListDs(): GetDashboardSalesProductLevelDs[] {
        return this.Ds.map((item) => new GetDashboardSalesProductLevelDs(item));
    }

}