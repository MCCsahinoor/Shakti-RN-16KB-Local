export interface ISalesInvoiceItem {
    dlr_code:   string;
    chld_code:  string;
    sku_code:   string;
    sku_desc:   string;
    ty_vol_ltr: number;
    ty_vol_kg:  number;
    ty_val:     number;
    asOn:       string;
    asOnT:      string;
}

export class SalesInvoiceItem {
            private readonly dlr_code: string;
            private readonly chld_code: string;
            private readonly sku_code: string;
            private readonly sku_desc: string;
            private readonly ty_vol_ltr: number;
            private readonly ty_vol_kg: number;
            private readonly ty_val: number;
            private readonly asOn: string;
            private readonly asOnT: string;

    constructor(props: ISalesInvoiceItem) {
        this.dlr_code = props.dlr_code;
        this.chld_code = props.chld_code;
        this.sku_code = props.sku_code;
        this.sku_desc = props.sku_desc;
        this.ty_vol_ltr = props.ty_vol_ltr;
        this.ty_vol_kg = props.ty_vol_kg;
        this.ty_val = props.ty_val;
        this.asOn = props.asOn;
        this.asOnT = props.asOnT;
    } 

    public get DlrCode(): string {
        return this.dlr_code;
    }
    public get ChldCode(): string {
        return this.chld_code;
    }
    public get SkuCode(): string {
        return this.sku_code;
    }
    public get SkuDesc(): string {
        return this.sku_desc;
    }
    public get TyVolLtr(): number {
        return this.ty_vol_ltr;
    }
    public get TyVolKg(): number {
        return this.ty_vol_kg;
    }
    public get TyVal(): number {
        return this.ty_val;
    }
    public get AsOn(): string {
        return this.asOn;
    }
    public get AsOnT(): string {
        return this.asOnT;
    }
}
