import { GetDashboardPntrWiseLeadDtlsData, GetDashboardPntrWiseLeadDtlsDataProps } from "./GetDashboardPntrWiseLeadDtlsData";


export interface GetDashboardPntrWiseLeadDtlsListProps {
    UserValid: string;
    NoOfRecord: number;
    Ds: GetDashboardPntrWiseLeadDtlsDataProps[]
}

export class GetDashboardPntrWiseLeadDtlsList {
    private readonly UserValid: string;
    private readonly NoOfRecord: number;
    private readonly Ds: GetDashboardPntrWiseLeadDtlsDataProps[];

    constructor(props: GetDashboardPntrWiseLeadDtlsListProps) {
        this.UserValid = props.UserValid;
        this.NoOfRecord = props.NoOfRecord;
        this.Ds = props.Ds;
    }
    public get PntrUserValid(): string {
        return this.UserValid;
    }

    public get PntrUNoOfRecord(): number {
        return this.NoOfRecord;
    }


    public get ListDs(): GetDashboardPntrWiseLeadDtlsData[] {
        return this.Ds.map((item) => new GetDashboardPntrWiseLeadDtlsData(item));
    }

}