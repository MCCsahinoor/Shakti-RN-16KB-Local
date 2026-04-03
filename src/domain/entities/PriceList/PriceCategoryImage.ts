
export interface PriceCategoryImage {
    cg_id: number;
    cg_name: string;
    oec_id: number;
    oec_desc: string;
    img: string
}

export class PriceImageDeta {
    private readonly cg_id: number;
    private readonly cg_name: string;
    private readonly oec_id: number;
    private readonly oec_desc: string;
    private readonly img: string;


    constructor(props: PriceCategoryImage) {
        this.cg_id = props.cg_id;
        this.cg_name = props.cg_name;
        this.oec_id = props.oec_id;
        this.oec_desc = props.oec_desc;
        this.img = props.img;

    }

    public get ImageCategoryId(): number {
        return this.cg_id;
    }

    public get ImageCategoryName(): string {
        return this.cg_name;
    }
    public get ImageCateorySubId(): number {
        return this.oec_id;
    }

    public get ImageCateorySubDesc(): string {
        return this.oec_desc;
    }
    public get CategoryImageName(): string {
        return this.img;
    }


}