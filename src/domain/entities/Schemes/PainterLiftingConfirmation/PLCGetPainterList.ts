import { PLCGetPainterListDs } from "./PLCGetPainterListDs";
import { PLCGetSchemeListDs } from "./PLCGetSchemeListDs";

export interface PLCGetPainterListProps {
    UserValid: string;
    NoOfRecord: number;
    Ds: PLCGetPainterListDs[]
}

export class PLCGetPainterList {
    private readonly UserValid: string;
    private readonly NoOfRecord: number;
    private readonly Ds: PLCGetPainterListDs[];

    constructor(props: PLCGetPainterListProps) {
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


    public get ListDs(): PLCGetPainterListDs[] {
        return this.Ds.map((item) => new PLCGetPainterListDs(item as any));
    }

}