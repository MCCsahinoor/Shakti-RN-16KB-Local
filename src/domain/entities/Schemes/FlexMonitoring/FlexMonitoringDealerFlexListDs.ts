import { FlexMonitoringDealerFlexListDataProps } from "./FlexMonitoringDealerFlexListData";

export interface FlexMonitoringDealerFlexListDsProps {
    Key: string;
    Value: FlexMonitoringDealerFlexListDataProps[];
}

export class FlexMonitoringDealerFlexListDs {
    private readonly Key: string;
    private readonly Value: FlexMonitoringDealerFlexListDataProps[];

    constructor(props: FlexMonitoringDealerFlexListDsProps) {
        this.Key = props.Key;
        this.Value = props.Value;
    }

    public get KeyItem(): string {
        return this.Key;
    }
}