export interface IMaterialReqPackListEntities {
    pkt_code: number;
    pkt_desc: string;
    asp_value: number;
}

export class MaterialReqPackListEntities {
    private readonly pkt_code: number;
    private readonly pkt_desc: string;
    private readonly asp_value: number;

    constructor(props: IMaterialReqPackListEntities) {
        this.pkt_code = props.pkt_code;
        this.pkt_desc = props.pkt_desc;
        this.asp_value = props.asp_value;
    }

    public get PackCode(): number {
        return this.pkt_code;
    }

    public get PackDesc(): string {
        return this.pkt_desc;
    }

    public get PackAspValue(): number {
        return this.asp_value;
    }
}