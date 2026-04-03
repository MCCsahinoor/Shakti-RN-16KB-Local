export interface I_GetSKUListValue {
    sku_code: string;
    sku_desc: string;
    sku_pack_size: string;
}

export class SKUListEntities {
    private readonly sku_code: string;
    private readonly sku_desc: string;
    private readonly sku_pack_size: string; 
    private added_Status: boolean;
    private margin: number | null;


    constructor(props: I_GetSKUListValue) {
        this.sku_code = props.sku_code;
        this.sku_desc = props.sku_desc;
        this.sku_pack_size = props.sku_pack_size;
        this.added_Status = false;
        this.margin = null;
    }

    public get SKU_Code(): string {
        return this.sku_code;
    }

    public get SKU_Desc(): string {
        return this.sku_desc;
    }

    public get SKU_Pack_Size(): string {
        return this.sku_pack_size;
    }

    public get Margin(): number | null {
        return this.margin;
    }

    public get addedStatus(): boolean {
        return this.added_Status;
    }

    public set Margin(value: number | null) {
        this.margin = value;
    }

    public set addedStatus(value: boolean) {
        this.added_Status = value;
    }




}