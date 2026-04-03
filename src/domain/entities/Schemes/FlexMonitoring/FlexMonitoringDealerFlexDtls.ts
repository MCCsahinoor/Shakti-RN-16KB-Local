import { FlexMonitoringDealerFlexDtlsDs, FlexMonitoringDealerFlexDtlsDsProps } from "./FlexMonitoringDealerFlexDtlsDs";

export interface FlexMonitoringDealerFlexDtlsProps {
    UserValid: string;
    NoOfRecord: number;
    Ds: FlexMonitoringDealerFlexDtlsDsProps[]
}

export class FlexMonitoringDealerFlexDtls {
    private readonly UserValid: string;
    private readonly NoOfRecord: number;
    private readonly Ds: FlexMonitoringDealerFlexDtlsDsProps[];

    constructor(props: FlexMonitoringDealerFlexDtlsProps) {
        this.UserValid = props.UserValid;
        this.NoOfRecord = props.NoOfRecord;
        this.Ds = props.Ds;
    }
    public get SchemeDtlsUserValid(): string {
        return this.UserValid;
    }

    public get SchemeDtlsNoOfRecord(): number {
        return this.NoOfRecord;
    }


    public get DtlsDs(): FlexMonitoringDealerFlexDtlsDs[] {
        return this.Ds.map((item) => new FlexMonitoringDealerFlexDtlsDs(item));
    }

}