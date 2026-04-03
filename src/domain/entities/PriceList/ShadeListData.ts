


export interface ShadeListDataProps {
    prd_code: string,
    prd_desc: string,
    oel_product_type_desc: null,
    shd_code: string,
    shd_desc: string,
    StockProductList: null
}
export class ShadeListData {
    private readonly prd_code: string;
    private readonly prd_desc: string;
    private readonly oel_product_type_desc: null;
    private readonly shd_code: string;
    private readonly shd_desc: string;
    private readonly StockProductList: null;

    constructor(props: ShadeListDataProps) {
        this.prd_code = props.prd_code;
        this.prd_desc = props.prd_desc;
        this.oel_product_type_desc = props.oel_product_type_desc;
        this.shd_code = props.shd_code;
        this.shd_desc = props.shd_desc;
        this.StockProductList = props.StockProductList;
    }

    public get ShadeListDataId(): string {
        return this.prd_code;
    }

    public get ShadeListDataDesc(): string {
        return this.prd_desc;
    }
    public get ShadeListDataTypeDesc(): null {
        return this.oel_product_type_desc;
    }

    public get ShadeListDataShCode(): string {
        return this.shd_code;
    }
    public get ShadeListDataShDesc(): string {
        return this.shd_desc;
    }
    public get ShadeListDataStock(): null {
        return this.StockProductList;
    }
}