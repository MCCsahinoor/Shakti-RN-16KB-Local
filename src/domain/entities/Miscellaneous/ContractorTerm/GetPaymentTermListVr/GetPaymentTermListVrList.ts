import { GetPaymentTermListVrDs, GetPaymentTermListVrDsProps } from "./GetPaymentTermListVrDs";

export interface GetPaymentTermListVrListProps {
    UserValid: string;
    NoOfRecord: number;
    Ds: GetPaymentTermListVrDsProps[]
}

export class GetPaymentTermListVrList {
    private readonly UserValid: string;
    private readonly NoOfRecord: number;
    private readonly Ds: GetPaymentTermListVrDsProps[];

    constructor(props: GetPaymentTermListVrListProps) {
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

    public get ListDs(): GetPaymentTermListVrDs[] {
        return this.Ds.map((item) => new GetPaymentTermListVrDs(item as any));
    }

}