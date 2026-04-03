export interface PLCGetSchmProdListDataProps {
    product_code: string,
    product_name: string,
    pack_size: string,
    trx_date: string,
    volume: number,
    listProductModel: string
}
export class PLCGetSchmProdListData {
    private readonly product_code: string;
    private readonly product_name: string;
    private readonly pack_size: string;
    private readonly trx_date: string;
    private readonly volume: number;
    private readonly listProductModel: string;

    constructor(props: PLCGetSchmProdListDataProps) {
        this.product_code = props.product_code;
        this.product_name = props.product_name;
        this.pack_size = props.pack_size;
        this.trx_date = props.trx_date;
        this.volume = props.volume;
        this.listProductModel = props.listProductModel;
    }

    public get ProductCode(): string {
        return this.product_code;
    }
    public get ProductName(): string {
        return this.product_name;
    }

    public get PackSize(): string {
        return this.pack_size;
    }

    public get TrxDate(): string {
        return this.trx_date;
    }
    public get Volume(): number {
        return this.volume;
    }
    public get ListProductModel(): string {
        return this.listProductModel;
    }

}