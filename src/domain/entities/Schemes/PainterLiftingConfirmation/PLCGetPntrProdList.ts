import { PLCGetPainterListDs } from "./PLCGetPainterListDs";
import { PLCGetPntrProdListDs } from "./PLCGetPntrProdListDs";
import { PLCGetSchemeListDs } from "./PLCGetSchemeListDs";

export interface PLCGetPntrProdListProps {
    UserValid: string;
    NoOfRecord: number;
    Ds: PLCGetPntrProdListDs[]
}

export class PLCGetPntrProdList {
    private readonly UserValid: string;
    private readonly NoOfRecord: number;
    private readonly Ds: PLCGetPntrProdListDs[];

    constructor(props: PLCGetPntrProdListProps) {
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


    public get ListDs(): PLCGetPntrProdListDs[] {
        return this.Ds.map((item) => new PLCGetPntrProdListDs(item as any));
    }

}