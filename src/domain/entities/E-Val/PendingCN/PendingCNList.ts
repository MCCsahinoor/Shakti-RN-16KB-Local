import { PendingCNDs, PendingCNDsProps } from "./PendingCNDs";

export interface PendingCNListProps {
    UserValid: string;
    NoOfRecord: number;
    Ds: PendingCNDsProps[]
}

export class PendingCNList {
    private readonly UserValid: string;
    private readonly NoOfRecord: number;
    private readonly Ds: PendingCNDsProps[];

    constructor(props: PendingCNListProps) {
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

    public get ListDs(): PendingCNDs[] {
        return this.Ds.map((item) => new PendingCNDs(item as any));
    }

}