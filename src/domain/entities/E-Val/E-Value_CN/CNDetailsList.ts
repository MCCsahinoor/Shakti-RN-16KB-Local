import { CNDetailsDs, CNDetailsDsProps } from "./CNDetailsDs";
import { CNListVrDs, CNListVrDsProps } from "./CNListVrDs";

export interface CNDetailsListProps {
    UserValid: string;
    NoOfRecord: number;
    Ds: CNDetailsDsProps[]
}

export class CNDetailsList {
    private readonly UserValid: string;
    private readonly NoOfRecord: number;
    private readonly Ds: CNDetailsDsProps[];

    constructor(props: CNDetailsListProps) {
        this.UserValid = props.UserValid;
        this.NoOfRecord = props.NoOfRecord;
        this.Ds = props.Ds;

    }
    public get CNDetailsUserValid(): string {
        return this.UserValid;
    }

    public get CNDetailsNoOfRecord(): number {
        return this.NoOfRecord;
    }

    public get ListDs(): CNDetailsDs[] {
        return this.Ds.map((item) => new CNDetailsDs(item as any));
    }

}