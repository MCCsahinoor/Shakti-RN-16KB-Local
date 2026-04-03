import { CNListVrDs, CNListVrDsProps } from "./CNListVrDs";

export interface CNListVr1ListProps {
    UserValid: string;
    NoOfRecord: number;
    Ds: CNListVrDsProps[]
}

export class CNListVrList {
    private readonly UserValid: string;
    private readonly NoOfRecord: number;
    private readonly Ds: CNListVrDsProps[];

    constructor(props: CNListVr1ListProps) {
        this.UserValid = props.UserValid;
        this.NoOfRecord = props.NoOfRecord;
        this.Ds = props.Ds;

    }
    public get CNListVr1UserValid(): string {
        return this.UserValid;
    }

    public get CNListVr1NoOfRecord(): number {
        return this.NoOfRecord;
    }

    public get ListDs(): CNListVrDs[] {
        return this.Ds.map((item) => new CNListVrDs(item as any));
    }

}