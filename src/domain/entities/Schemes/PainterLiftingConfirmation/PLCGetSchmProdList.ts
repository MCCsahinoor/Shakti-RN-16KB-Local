import { PLCGetPainterListDs } from "./PLCGetPainterListDs";
import { PLCGetSchemeListDs } from "./PLCGetSchemeListDs";
import { PLCGetSchmProdListDs } from "./PLCGetSchmProdListDs";

export interface PLCGetSchmProdListProps {
    UserValid: string;
    NoOfRecord: number;
    Ds: PLCGetSchmProdListDs[]
}

export class PLCGetSchmProdList {
    private readonly UserValid: string;
    private readonly NoOfRecord: number;
    private readonly Ds: PLCGetSchmProdListDs[];

    constructor(props: PLCGetSchmProdListProps) {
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


    public get ListDs(): PLCGetSchmProdListDs[] {
        return this.Ds.map((item) => new PLCGetSchmProdListDs(item as any));
    }

}