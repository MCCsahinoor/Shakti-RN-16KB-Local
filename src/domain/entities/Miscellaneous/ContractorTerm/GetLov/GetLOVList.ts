import { GetLOVDs, GetLOVDsProps } from "./GetLOVDs";

export interface GetLOVListProps {
    UserValid: string;
    NoOfRecord: number;
    Ds: GetLOVDsProps[]
}

export class GetLOVList {
    private readonly UserValid: string;
    private readonly NoOfRecord: number;
    private readonly Ds: GetLOVDsProps[];

    constructor(props: GetLOVListProps) {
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

    public get ListDs(): GetLOVDs[] {
        return this.Ds.map((item) => new GetLOVDs(item as any));
    }

}