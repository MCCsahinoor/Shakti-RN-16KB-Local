export interface I_GetFormulaDataValue {
    clr_sku_code: string;
    clr_sku_desc: string;
    clr_sku_gst: number;
    clr_sku_dnp: number;
    clr_sku_mrp: number;
    base_sku_code: string;
    base_sku_desc: string;
    base_sku_dnp: number;
    base_sku_gst: number;
    base_sku_mrp: number;
    sku_short_desc: string;
    RGB: string;
    scb_shot: number;
    version_desc: string;
    clr_sku_mrp_yn: string;
    base_sku_mrp_yn: string;
}

export class FormulaGenerateEntities {
    private readonly clr_sku_code: string;
    private readonly clr_sku_desc: string;
    private readonly clr_sku_gst: number;
    private readonly clr_sku_dnp: number;
    private readonly clr_sku_mrp: number;
    private readonly base_sku_code: string;
    private readonly base_sku_desc: string;
    private readonly base_sku_dnp: number;
    private readonly base_sku_gst: number;
    private readonly base_sku_mrp: number;
    private readonly sku_short_desc: string;
    private readonly RGB: string;
    private readonly scb_shot: number;
    private readonly version_desc: string;
    private readonly clr_sku_mrp_yn: string;
    private readonly base_sku_mrp_yn: string;


    constructor(props: I_GetFormulaDataValue) {
        this.clr_sku_code = props.clr_sku_code;
        this.clr_sku_desc = props.clr_sku_desc;
        this.clr_sku_gst = props.clr_sku_gst;
        this.clr_sku_dnp = props.clr_sku_dnp;
        this.clr_sku_mrp = props.clr_sku_mrp;
        this.base_sku_code = props.base_sku_code;
        this.base_sku_desc = props.base_sku_desc;
        this.base_sku_dnp = props.base_sku_dnp;
        this.base_sku_gst = props.base_sku_gst;
        this.base_sku_mrp = props.base_sku_mrp;
        this.sku_short_desc = props.sku_short_desc;
        this.RGB = props.RGB;
        this.scb_shot = props.scb_shot;
        this.version_desc = props.version_desc;
        this.clr_sku_mrp_yn = props.clr_sku_mrp_yn;
        this.base_sku_mrp_yn = props.base_sku_mrp_yn;
    }

    public get CLR_SKU_Code(): string {
        return this.clr_sku_code;
    }

    public get CLR_SKU_Desc(): string {
        return this.clr_sku_desc;
    }

    public get CLR_SKU_GST(): number {
        return this.clr_sku_gst;
    }

    public get CLR_SKU_DNP(): number {
        return this.clr_sku_dnp;
    }

    public get CLR_SKU_MRP(): number {
        return this.clr_sku_mrp;
    }

    public get BASE_SKU_Code(): string {
        return this.base_sku_code;
    }

    public get BASE_SKU_Desc(): string {
        return this.base_sku_desc;
    }

    public get BASE_SKU_DNP(): number {
        return this.base_sku_dnp;
    }

    public get BASE_SKU_GST(): number {
        return this.base_sku_gst;
    }

    public get BASE_SKU_MRP(): number {
        return this.base_sku_mrp;
    }

    public get SKU_Short_Desc(): string {
        return this.sku_short_desc;
    }

    public get RGBCode(): string {
        return this.RGB;
    }

    public get SCB_Shot(): number {
        return this.scb_shot;
    }

    public get Version_Desc(): string {
        return this.version_desc;
    }

    public get CLR_SKU_MRP_YN(): string {
        return this.clr_sku_mrp_yn;
    }

    public get BASE_SKU_MRP_YN(): string {
        return this.base_sku_mrp_yn;
    }

}