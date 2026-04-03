import { GetUrbanLeadOrderDs, GetUrbanLeadOrderDsProps } from "./GetUrbanLeadOrderDs";

export interface GetUrbanLeadOrderListProps {
    UserValid: string;
    NoOfRecord: number;
    Ds: GetUrbanLeadOrderDsProps[]
}

export class GetUrbanLeadOrderList {
    private readonly UserValid: string;
    private readonly NoOfRecord: number;
    private readonly Ds: GetUrbanLeadOrderDsProps[];

    constructor(props: GetUrbanLeadOrderListProps) {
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

    public get ListDs(): GetUrbanLeadOrderDs[] {
        return this.Ds.map((item) => new GetUrbanLeadOrderDs(item as any));
    }

}