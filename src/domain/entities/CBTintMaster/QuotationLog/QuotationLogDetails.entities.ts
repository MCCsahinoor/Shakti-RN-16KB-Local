export interface IQuotationLogDetailsValue {
    clr_sku_code: string;
    clr_sku_desc: string;
    clr_sku_dnp: string;
    clr_sku_mrp: string;
    base_sku_code: string;
    base_sku_desc: string;
    base_sku_dnp: string;
    base_sku_mrp: string;
    sku_short_desc: string;
    RGB_CLRNT: string;
    scb_shot: string;
    RGB_COLOR: string;
    et_qty: string;
    scb_clr_code: string;
    scb_clr_name: string;
}


export class QuotationLogDetailsEntities {
    private readonly clr_sku_code: string;
    private readonly clr_sku_desc: string;
    private readonly clr_sku_dnp: string;
    private readonly clr_sku_mrp: string;
    private readonly base_sku_code: string;
    private readonly base_sku_desc: string;
    private readonly base_sku_dnp: string;
    private readonly base_sku_mrp: string;
    private readonly sku_short_desc: string;
    private readonly RGB_CLRNT: string;
    private readonly scb_shot: string;
    private readonly RGB_COLOR: string;
    private readonly et_qty: string;
    private readonly scb_clr_code: string;
    private readonly scb_clr_name: string;

    constructor(props: IQuotationLogDetailsValue) {
        this.clr_sku_code = props.clr_sku_code;
        this.clr_sku_desc = props.clr_sku_desc;
        this.clr_sku_dnp = props.clr_sku_dnp;
        this.clr_sku_mrp = props.clr_sku_mrp;
        this.base_sku_code = props.base_sku_code;
        this.base_sku_desc = props.base_sku_desc;
        this.base_sku_dnp = props.base_sku_dnp;
        this.base_sku_mrp = props.base_sku_mrp;
        this.sku_short_desc = props.sku_short_desc;
        this.RGB_CLRNT = props.RGB_CLRNT;
        this.scb_shot = props.scb_shot;
        this.RGB_COLOR = props.RGB_COLOR;
        this.et_qty = props.et_qty;
        this.scb_clr_code = props.scb_clr_code;
        this.scb_clr_name = props.scb_clr_name;
    }

    public get ClrSkuCode(): string {
        return this.clr_sku_code;
    }

    public get ClrSkuDesc(): string {
        return this.clr_sku_desc;
    }

    public get ClrSkuDnp(): string {
        return this.clr_sku_dnp;
    }

    public get ClrSkuMrp(): string {
        return this.clr_sku_mrp;
    }

    public get BaseSkuCode(): string {
        return this.base_sku_code;
    }

    public get BaseSkuDesc(): string {
        return this.base_sku_desc;
    }

    public get BaseSkuDnp(): string {
        return this.base_sku_dnp;
    }

    public get BaseSkuMrp(): string {
        return this.base_sku_mrp;
    }

    public get SkuShortDesc(): string {
        return this.sku_short_desc;
    }

    public get RgbClrnt(): string {
        return this.RGB_CLRNT;
    }

    public get ScbShot(): string {
        return this.scb_shot;
    }

    public get RgbColor(): string {
        return this.RGB_COLOR;
    }

    public get EtQty(): string {
        return this.et_qty;
    }

    public get ScbClrCode(): string {
        return this.scb_clr_code;
    }

    public get ScbClrName(): string {
        return this.scb_clr_name;
    }
}