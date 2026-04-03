export interface LeadMaterialPackSizeDataProps {
    pkt_code: string;
    pkt_desc: string;
    asp_value: string;
    cat_code: string;
    grp_code: string;
}

export class LeadMaterialPackSizeData {
    private readonly pkt_code: string;
    private readonly pkt_desc: string;
    private readonly asp_value: string;
    private readonly cat_code: string;
    private readonly grp_code: string;

    constructor(props: LeadMaterialPackSizeDataProps) {
        this.pkt_code = props.pkt_code;
        this.pkt_desc = props.pkt_desc;
        this.asp_value = props.asp_value;
        this.cat_code = props.cat_code;
        this.grp_code = props.grp_code;
    }

    public get PackSizeCode(): string {
        return this.pkt_code;
    }

    public get PackSizeDesc(): string {
        return this.pkt_desc;
    }

    public get PackSizeAspValue(): string {
        return this.asp_value;
    }

    public get PackSizeCatCode(): string {
        return this.cat_code;
    }

    public get PackSizeGrpCode(): string {
        return this.grp_code;
    }


}
