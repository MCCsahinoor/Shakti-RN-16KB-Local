import { FlexMonitoringDealerFlexDtlsDataProps } from "./FlexMonitoringDealerFlexDtlsData";

export interface FlexMonitoringDealerFlexDtlsDsProps {
    Key: string;
    Value: FlexMonitoringDealerFlexDtlsDataProps[];
}

export class FlexMonitoringDealerFlexDtlsDs {
    private readonly Key: string;
    private readonly Value: FlexMonitoringDealerFlexDtlsDataProps[];

    constructor(props: FlexMonitoringDealerFlexDtlsDsProps) {
        this.Key = props.Key;
        this.Value = props.Value;
    }

    public get KeyItem(): string {
        return this.Key;
    }
}