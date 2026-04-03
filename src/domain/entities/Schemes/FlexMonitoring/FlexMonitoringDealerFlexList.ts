import { FlexMonitoringDealerFlexListDs, FlexMonitoringDealerFlexListDsProps } from "./FlexMonitoringDealerFlexListDs";



export interface FlexMonitoringDealerFlexListProps {
    UserValid: string;
    NoOfRecord: number;
    Ds: FlexMonitoringDealerFlexListDsProps[]
}

export class FlexMonitoringDealerFlexList {
    private readonly UserValid: string;
    private readonly NoOfRecord: number;
    private readonly Ds: FlexMonitoringDealerFlexListDsProps[];

    constructor(props: FlexMonitoringDealerFlexListProps) {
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


    public get ListDs(): FlexMonitoringDealerFlexListDs[] {
        return this.Ds.map((item) => new FlexMonitoringDealerFlexListDs(item));
    }

}