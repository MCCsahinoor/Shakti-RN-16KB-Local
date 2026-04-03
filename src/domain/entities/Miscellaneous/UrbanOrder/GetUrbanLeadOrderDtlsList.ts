import { GetUrbanLeadOrderDs, GetUrbanLeadOrderDsProps } from "./GetUrbanLeadOrderDs";
import { GetUrbanLeadOrderDtlsDs, GetUrbanLeadOrderDtlsDsProps } from "./GetUrbanLeadOrderDtlsDs";

export interface GetUrbanLeadOrderDtlsListProps {
    UserValid: string;
    NoOfRecord: number;
    Ds: GetUrbanLeadOrderDtlsDsProps[]
}

export class GetUrbanLeadOrderDtlsList {
    private readonly UserValid: string;
    private readonly NoOfRecord: number;
    private readonly Ds: GetUrbanLeadOrderDtlsDsProps[];

    constructor(props: GetUrbanLeadOrderDtlsListProps) {
        this.UserValid = props.UserValid;
        this.NoOfRecord = props.NoOfRecord;
        this.Ds = props.Ds;

    }
    public get PendingCNUserValid(): string {
        return this.UserValid;
    }

    public get PendingCNNoOfRecord(): number {
        return this.NoOfRecord;
    }

    public get ListDs(): GetUrbanLeadOrderDtlsDs[] {
        return this.Ds.map((item) => new GetUrbanLeadOrderDtlsDs(item as any));
    }

}