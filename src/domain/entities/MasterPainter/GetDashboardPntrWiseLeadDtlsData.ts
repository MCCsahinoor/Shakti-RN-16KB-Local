export interface GetDashboardPntrWiseLeadDtlsDataProps {
    Business: string,
    Received: number,
    Converted: number,
    Job_Val: number,
    CSAT: number,

}

export class GetDashboardPntrWiseLeadDtlsData {
    private readonly Business: string;
    private readonly Received: number;
    private readonly Converted: number;
    private readonly Job_Val: number;
    private readonly CSAT: number;


    constructor(props: GetDashboardPntrWiseLeadDtlsDataProps) {
        this.Business = props.Business;
        this.Received = props.Received;
        this.Converted = props.Converted;
        this.Job_Val = props.Job_Val;
        this.CSAT = props.CSAT;

    }

    public get PntrBusiness(): string {
        return this.Business;
    }

    public get PntrReceived(): number {
        return this.Received;
    }

    public get PntrConverted(): number {
        return this.Converted;
    }

    public get PntrJobVal(): number {
        return this.Job_Val;
    }

    public get PntrCSAT(): number {
        return this.CSAT;
    }
}
