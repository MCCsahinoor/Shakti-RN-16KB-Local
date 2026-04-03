import { GetOrderDetailsDs, GetOrderDetailsDsProps } from "./GetOrderDetailsDs";

export interface GetOrderDetailsListProps {
    UserValid: string;
    NoOfRecord: number;
    Ds: GetOrderDetailsDsProps[]
}

export class GetOrderDetailsList {
    private readonly UserValid: string;
    private readonly NoOfRecord: number;
    private readonly Ds: GetOrderDetailsDsProps[];

    constructor(props: GetOrderDetailsListProps) {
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


    public get ListDs(): GetOrderDetailsDs[] {
        return this.Ds.map((item) => new GetOrderDetailsDs(item as any));
    }

}