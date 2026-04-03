export interface PLCGetPntrProdListDataProps {
    product_code: string,
    product_name: string,
    qualified_vol: number,
    approved_vol: number,
    rejected_vol: number,
    pending_vol: number,
    listProductModel: string
}
export class PLCGetPntrProdListData {
    private readonly product_code: string;
    private readonly product_name: string;
    private readonly qualified_vol: number;
    private readonly approved_vol: number;
    private readonly rejected_vol: number;
    private readonly pending_vol: number;
    private readonly listProductModel: string;

    constructor(props: PLCGetPntrProdListDataProps) {
        this.product_code = props.product_code;
        this.product_name = props.product_name;
        this.qualified_vol = props.qualified_vol;
        this.approved_vol = props.approved_vol;
        this.rejected_vol = props.rejected_vol;
        this.pending_vol = props.pending_vol;
        this.listProductModel = props.listProductModel;
    }

    public get ProductCode(): string {
        return this.product_code;
    }
    public get ProductName(): string {
        return this.product_name;
    }

    public get QualifiedVol(): number {
        return this.qualified_vol;
    }

    public get ApprovedVol(): number {
        return this.approved_vol;
    }
    public get Rejected_vol(): number {
        return this.rejected_vol;
    }

    public get PendingVol(): number {
        return this.pending_vol;
    }

    public get ListProductModel(): string {
        return this.listProductModel;
    }

}