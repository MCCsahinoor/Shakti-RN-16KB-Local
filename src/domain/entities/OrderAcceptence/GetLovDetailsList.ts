import { GetLovDetailsDs, GetLovDetailsDsProps } from "./GetLovDetailsDS";

export interface GetLovDetailsListProps {
    UserValid: string;
    NoOfRecord: number;
    Ds: GetLovDetailsDsProps[]
}

export class GetLovDetailsList {
    private readonly UserValid: string;
    private readonly NoOfRecord: number;
    private readonly Ds: GetLovDetailsDsProps[];

    constructor(props: GetLovDetailsListProps) {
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


    public get ListDs(): GetLovDetailsDs[] {
        return this.Ds.map((item) => new GetLovDetailsDs(item as any));
    }

}