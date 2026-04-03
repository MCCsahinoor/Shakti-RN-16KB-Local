export interface GetUrbanLeadOrderDtlsDataProps {
    od_sku_code: string;
    od_sku_desc: string;
    od_nop: number;
    od_dpl: number;
    od_rate_per_pack: number;
    od_ordr_qty: number;
    od_pack_size: number;
    od_ordr_id: number;
    od_dlr_price: number;
    gst: number;
    amount: number;
    ulod_shade_code: string;
    ulod_shade_name: string;
}

export class GetUrbanLeadOrderDtlsData {
    private readonly od_sku_code: string;
    private readonly od_sku_desc: string;
    private readonly od_nop: number;
    private readonly od_dpl: number;
    private readonly od_rate_per_pack: number;
    private readonly od_ordr_qty: number;
    private readonly od_pack_size: number;
    private readonly od_ordr_id: number;
    private readonly od_dlr_price: number;
    private readonly gst: number;
    private readonly amount: number;
    private readonly ulod_shade_code: string;
    private readonly ulod_shade_name: string;

    constructor(props: GetUrbanLeadOrderDtlsDataProps) {
        this.od_sku_code = props.od_sku_code;
        this.od_sku_desc = props.od_sku_desc;
        this.od_nop = props.od_nop;
        this.od_dpl = props.od_dpl;
        this.od_rate_per_pack = props.od_rate_per_pack;
        this.od_ordr_qty = props.od_ordr_qty;
        this.od_pack_size = props.od_pack_size;
        this.od_ordr_id = props.od_ordr_id;
        this.od_dlr_price = props.od_dlr_price;
        this.gst = props.gst;
        this.amount = props.amount;
        this.ulod_shade_code = props.ulod_shade_code;
        this.ulod_shade_name = props.ulod_shade_name;
    }

    public get OdSkuCode(): string {
        return this.od_sku_code;
    }

    public get OdSkuDesc(): string {
        return this.od_sku_desc;
    }

    public get OdNop(): number {
        return this.od_nop;
    }

    public get OdDpl(): number {
        return this.od_dpl;
    }

    public get OdRatePerPack(): number {
        return this.od_rate_per_pack;
    }

    public get OdOrdrQty(): number {
        return this.od_ordr_qty;
    }

    public get OdPackSize(): number {
        return this.od_pack_size;
    }

    public get OdOrdrId(): number {
        return this.od_ordr_id;
    }

    public get OdDlrPrice(): number {
        return this.od_dlr_price;
    }

    public get Gst(): number {
        return this.gst;
    }

    public get Amount(): number {
        return this.amount;
    }

    public get UlodShadeCode(): string {
        return this.ulod_shade_code;
    }

    public get UlodShadeName(): string {
        return this.ulod_shade_name;
    }
}
