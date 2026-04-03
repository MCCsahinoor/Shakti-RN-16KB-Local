export interface GetOrderDetailsDataProps {
    pc_desc: string;
    prd_name: string;
    sku_desc: string;
    sku_code: string;
    NOP: string;
    Rate: number;
    InvoiceNOP: number;
    sku_mrp: number;
    ps_price: number;
    Discount: number;
    DiscountAmount: number;
    stk_nop: number;
    amount: number;
}

export class GetOrderDetailsData {
    private readonly pc_desc: string;
    private readonly prd_name: string;
    private readonly sku_desc: string;
    private readonly sku_code: string;
    private readonly NOP: string;
    private readonly Rate: number;
    private readonly InvoiceNOP: number;
    private readonly sku_mrp: number;
    private readonly ps_price: number;
    private readonly Discount: number;
    private readonly DiscountAmount: number;
    private readonly stk_nop: number;
    private readonly amount: number;

    constructor(props: GetOrderDetailsDataProps) {
        this.pc_desc = props.pc_desc;
        this.prd_name = props.prd_name;
        this.sku_desc = props.sku_desc;
        this.sku_code = props.sku_code;
        this.NOP = props.NOP;
        this.Rate = props.Rate;
        this.InvoiceNOP = props.InvoiceNOP;
        this.sku_mrp = props.sku_mrp;
        this.ps_price = props.ps_price;
        this.Discount = props.Discount;
        this.DiscountAmount = props.DiscountAmount;
        this.stk_nop = props.stk_nop;
        this.amount = props.amount;
    }

    public get PcDesc(): string {
        return this.pc_desc;
    }

    public get PrdName(): string {
        return this.prd_name;
    }

    public get SkuDesc(): string {
        return this.sku_desc;
    }

    public get SkuCode(): string {
        return this.sku_code;
    }

    public get Nop(): string {
        return this.NOP;
    }

    public get RateValue(): number {
        return this.Rate;
    }

    public get InvoiceNop(): number {
        return this.InvoiceNOP;
    }

    public get SkuMrp(): number {
        return this.sku_mrp;
    }

    public get PsPrice(): number {
        return this.ps_price;
    }

    public get DiscountValue(): number {
        return this.Discount;
    }

    public get DiscountAmountValue(): number {
        return this.DiscountAmount;
    }

    public get StockNop(): number {
        return this.stk_nop;
    }

    public get Amount(): number {
        return this.amount;
    }
}
