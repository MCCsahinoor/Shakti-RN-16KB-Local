
import { SchemeListDs, SchemeListDsProps } from "./SchemeListDs";


export interface SchemeListProps {
    UserValid: string;
    NoOfRecord: number;
    Ds: SchemeListDsProps[]
}

export class SchemeList  {
    private readonly UserValid: string;
    private readonly NoOfRecord: number;
    private readonly Ds: SchemeListDsProps[];

    constructor(props: SchemeListProps) {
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


    public get ListDs(): any[] {
        return this.Ds.map((item: SchemeListDsProps) => {
            return new SchemeListDs(item);
        });
    }
}