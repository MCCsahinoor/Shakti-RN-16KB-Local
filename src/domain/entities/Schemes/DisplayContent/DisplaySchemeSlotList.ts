import { GetDisplaySchemeSlotListDs } from "./DisplaySchemeSlotListDs";


export interface DisplaySchemeSlotListProps {
    UserValid: string;
    NoOfRecord: number;
    Ds: GetDisplaySchemeSlotListDs[]
}

export class DisplaySchemeSlotList {
    private readonly UserValid: string;
    private readonly NoOfRecord: number;
    private readonly Ds: GetDisplaySchemeSlotListDs[];

    constructor(props: DisplaySchemeSlotListProps) {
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


    public get ListDs(): GetDisplaySchemeSlotListDs[] {
        return this.Ds.map((item) => new GetDisplaySchemeSlotListDs(item as any));
    }

}