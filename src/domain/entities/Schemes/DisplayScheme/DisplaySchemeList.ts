
import { DisplaySchemeListDs, DisplaySchemeListDsProps } from "./DisplaySchemeListDs";


export interface DisplaySchemeListProps {
    UserValid: string;
    NoOfRecord: number;
    Ds: DisplaySchemeListDsProps[]
}

export class DisplaySchemeList {
    private readonly UserValid: string;
    private readonly NoOfRecord: number;
    private readonly Ds: DisplaySchemeListDsProps[];

    constructor(props: DisplaySchemeListProps) {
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


    public get ListDs(): DisplaySchemeListDs[] {
        return this.Ds.map((item) => new DisplaySchemeListDs(item));
    }

}