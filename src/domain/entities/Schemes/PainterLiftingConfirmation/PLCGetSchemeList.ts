import { PLCGetSchemeListDs } from "./PLCGetSchemeListDs";

export interface PLCGetSchemeListProps {
    UserValid: string;
    NoOfRecord: number;
    Ds: PLCGetSchemeListDs[]
}

export class PLCGetSchemeList {
    private readonly UserValid: string;
    private readonly NoOfRecord: number;
    private readonly Ds: PLCGetSchemeListDs[];

    constructor(props: PLCGetSchemeListProps) {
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


    public get ListDs(): PLCGetSchemeListDs[] {
        return this.Ds.map((item) => new PLCGetSchemeListDs(item as any));
    }

}