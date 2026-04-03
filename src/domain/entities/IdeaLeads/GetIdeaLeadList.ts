import { GetIdeaLeadListDs, GetIdeaLeadListDsProps } from "./GetIdeaLeadListDs";

export interface GetIdeaLeadListProps {
    UserValid: string;
    NoOfRecord: number;
    Ds: GetIdeaLeadListDsProps[]
}

export class GetIdeaLeadList {
    private readonly UserValid: string;
    private readonly NoOfRecord: number;
    private readonly Ds: GetIdeaLeadListDsProps[];

    constructor(props: GetIdeaLeadListProps) {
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

    public get ListDs(): GetIdeaLeadListDs[] {
        return this.Ds.map((item) => new GetIdeaLeadListDs(item as any));
    }

}