import { PendingCNListDs, PendingCNListDsProps } from "./PendingCNListDs";

export interface PendingCNListProps {
    UserValid: string;
    NoOfRecord: number;
    Ds: PendingCNListDsProps[]
}

export class PendingCNList {
    private readonly UserValid: string;
    private readonly NoOfRecord: number;
    private readonly Ds: PendingCNListDsProps[];

    constructor(props: PendingCNListProps) {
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

    public get ListDs(): PendingCNListDs[] {
        return this.Ds.map((item) => new PendingCNListDs(item));
    }

}