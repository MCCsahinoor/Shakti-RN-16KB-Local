export interface I_GetProductListValue {
    prd_code: string;
    prd_desc: string;
}

export class ProductListEntities {
    private readonly prd_code: string;
    private readonly prd_desc: string;

    constructor(props: I_GetProductListValue) {
        this.prd_code = props.prd_code;
        this.prd_desc = props.prd_desc;
    }

    public get PRD_Code(): string {
        return this.prd_code;
    }

    public get PRD_Desc(): string {
        return this.prd_desc;
    }

}