export interface ProductListDataProps {
    prd_code: number;
    prd_desc: string;
    oel_product_type_desc: string;
    shd_code: null;
    shd_desc: null;
    StockProductList: null;
}
export class ProductListData {
    private readonly prd_code: number;
    private readonly prd_desc: string;
    private readonly oel_product_type_desc: string;
    private readonly shd_code: null;
    private readonly shd_desc: null;
    private readonly StockProductList: null;

    constructor(props: ProductListDataProps) {
        this.prd_code = props.prd_code;
        this.prd_desc = props.prd_desc;
        this.oel_product_type_desc = props.oel_product_type_desc;
        this.shd_code = props.shd_code;
        this.shd_desc = props.shd_desc;
        this.StockProductList = props.StockProductList;
    }

    public get ProductListDataId(): number {
        return this.prd_code;
    }

    public get ProductListDataDesc(): string {
        return this.prd_desc;
    }
    public get ProductListDataTypeDesc(): string {
        return this.oel_product_type_desc;
    }

    public get ProductListDataShCode(): null {
        return this.shd_code;
    }
    public get ProductListDataShDesc(): null {
        return this.shd_desc;
    }
    public get ProductListDataStock(): null {
        return this.StockProductList;
    }
}
