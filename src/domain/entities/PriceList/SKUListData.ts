


export interface SKUListDataProps {
    sku_code: string,
    sku_desc: string,
    sku_dnp: string,
    sku_dpl: string,
    sku_mrp: string,
    sku_apl: string,
    asOn: string
}
export class SkuListData {
    private readonly sku_code: string;
    private readonly sku_desc: string;
    private readonly sku_dnp: string;
    private readonly sku_dpl: string;
    private readonly sku_mrp: string;
    private readonly sku_apl: string;
    private readonly asOn: string;

    constructor(props: SKUListDataProps) {
        this.sku_code = props.sku_code;
        this.sku_desc = props.sku_desc;
        this.sku_dnp = props.sku_dnp;
        this.sku_dpl = props.sku_dpl;
        this.sku_mrp = props.sku_mrp;
        this.sku_apl = props.sku_apl;
        this.asOn = props.asOn;
    }

    public get ShadeListDataId(): string {
        return this.sku_code;
    }

    public get ShadeListDataDesc(): string {
        return this.sku_desc;
    }
    public get ShadeListDnpDesc(): string {
        return this.sku_dnp;
    }

    public get ShadeListDataShCode(): string {
        return this.sku_dpl;
    }

    public get ShadeListMrpCode(): string {
        return this.sku_mrp;
    }
    public get ShadeListDataShDesc(): string {
        return this.sku_apl;
    }
    public get ShadeListDataStock(): string {
        return this.asOn;
    }
}