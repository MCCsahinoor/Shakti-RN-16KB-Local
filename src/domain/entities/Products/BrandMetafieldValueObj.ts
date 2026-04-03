export interface BrandMetafieldValueObjProps {
    img_url: string;
    img_name: string;
    value: string;
    uom: string;
}
export class BrandMetafieldValueObj {
    private readonly img_url: string;
    private readonly img_name: string;
    private readonly value: string;
    private readonly uom: string;

    constructor(props: BrandMetafieldValueObjProps) {
        this.img_url = props.img_name;
        this.img_name = props.img_name;
        this.value = props.value;
        this.uom = props.uom;
    }
    public BrandMetafieldValueObjImgUrl(): string {
        return this.img_url;
    }
    public BrandMetafieldValueObjImgName(): string {
        return this.img_name;
    }
    public BrandMetafieldValueObjValue(): string {
        return this.value;
    }
    public BrandMetafieldValueObjUom(): string {
        return this.uom;
    }

}