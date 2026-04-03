import { CNListDs, CNListDsProps } from "./CNListDs";

export interface CNListProps {
    UserValid: string;
    NoOfRecord: number;
    Ds: CNListDsProps[]
}

export class CNList {
    private readonly UserValid: string;
    private readonly NoOfRecord: number;
    private readonly Ds: CNListDsProps[];

    constructor(props: CNListProps) {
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

    public get ListDs(): CNListDs[] {
        return this.Ds.map((item) => new CNListDs(item));
    }

}