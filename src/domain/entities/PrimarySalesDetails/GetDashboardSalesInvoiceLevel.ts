import { GetDashboardSalesInvoiceLevelDs, GetDashboardSalesInvoiceLevelDsProps } from "./GetDashboardSalesInvoiceLevelDs";

export interface GetDashboardSalesInvoiceLevelProps {
    UserValid: string;
    NoOfRecord: number;
    Ds: GetDashboardSalesInvoiceLevelDsProps[]
}

export class GetDashboardSalesInvoiceLevel {
    private readonly UserValid: string;
    private readonly NoOfRecord: number;
    private readonly Ds: GetDashboardSalesInvoiceLevelDsProps[];

    constructor(props: GetDashboardSalesInvoiceLevelProps) {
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

    public get ListDs(): GetDashboardSalesInvoiceLevelDs[] {
        return this.Ds.map((item) => new GetDashboardSalesInvoiceLevelDs(item));
    }

}