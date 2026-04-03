export interface LeadMaterialProductEntitiesProps {
    lmd_id: number;
    srl_no: number;
    cat_code: string;
    cat_desc: string;
    grp_code: number;
    grp_desc: string;
    pkt_code: number;
    pkt_desc: string;
    product: string;
    asp_value: number;
    quantity: number;
    created_date: string;
    aprv_yn: string;
    aprv_pkt: number;
    aprv_asp: number;
    aprv_qty: number;
    vol: number;
}

export class LeadMaterialProductEntities {
    private readonly lmd_id: number;
    private readonly srl_no: number;
    private readonly cat_code: string;
    private readonly cat_desc: string;
    private readonly grp_code: number;
    private readonly grp_desc: string;
    private readonly pkt_code: number;
    private readonly pkt_desc: string;
    private readonly product: string;
    private readonly asp_value: number;
    private readonly quantity: number;
    private readonly created_date: string;
    private readonly aprv_yn: string;
    private readonly aprv_pkt: number;
    private readonly aprv_asp: number;
    private readonly aprv_qty: number;
    private readonly vol: number;

    constructor(props: LeadMaterialProductEntitiesProps) {
        this.lmd_id = props.lmd_id;
        this.srl_no = props.srl_no;
        this.cat_code = props.cat_code;
        this.cat_desc = props.cat_desc;
        this.grp_code = props.grp_code;
        this.grp_desc = props.grp_desc;
        this.pkt_code = props.pkt_code;
        this.pkt_desc = props.pkt_desc;
        this.product = props.product;
        this.asp_value = props.asp_value;
        this.quantity = props.quantity;
        this.created_date = props.created_date;
        this.aprv_yn = props.aprv_yn;
        this.aprv_pkt = props.aprv_pkt;
        this.aprv_asp = props.aprv_asp;
        this.aprv_qty = props.aprv_qty;
        this.vol = props.vol;
    }

    public get LmdId(): number {
        return this.lmd_id;
    }

    public get SrlNo(): number {
        return this.srl_no;
    }

    public get CatCode(): string {
        return this.cat_code;
    }

    public get CatDesc(): string {
        return this.cat_desc;
    }

    public get GrpCode(): number {
        return this.grp_code;
    }

    public get GrpDesc(): string {
        return this.grp_desc;
    }

    public get PktCode(): number {
        return this.pkt_code;
    }

    public get PktDesc(): string {
        return this.pkt_desc;
    }

    public get Product(): string {
        return this.product;
    }

    public get AspValue(): number {
        return this.asp_value;
    }

    public get Quantity(): number {
        return this.quantity;
    }

    public get CreatedDate(): string {
        return this.created_date;
    }

    public get AprvYn(): string {
        return this.aprv_yn;
    }

    public get AprvPkt(): number {
        return this.aprv_pkt;
    }

    public get AprvAsp(): number {
        return this.aprv_asp;
    }

    public get AprvQty(): number {
        return this.aprv_qty;
    }

    public get Volume(): number {
        return this.vol;
    }


}