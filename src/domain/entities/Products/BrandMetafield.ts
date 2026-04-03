import { BrandMedia, BrandMediaProps } from "./BrandMedia";
import { BrandMetafieldValueObj, BrandMetafieldValueObjProps } from "./BrandMetafieldValueObj";

export interface BrandMetafieldProps {
    id: string;
    name: string;
    alias: string;
    desc: string;
    value: string;
    value_obj: BrandMetafieldValueObjProps[];
    has_html_value: boolean;
    uom: string;
    field_type: string;
    field_data_type: string;
    sequence: number;
    image: BrandMediaProps[];
}
export class BrandMetafield {
    private readonly id: string;
    private readonly name: string;
    private readonly alias: string;
    private readonly desc: string;
    private readonly value: string;
    private readonly value_obj: BrandMetafieldValueObjProps[];
    private readonly has_html_value: boolean;
    private readonly field_type: string;
    private readonly field_data_type: string;
    private readonly sequence: number;
    private readonly image: BrandMediaProps[];

    constructor(props: BrandMetafieldProps) {
        this.id = props.id;
        this.name = props.name;
        this.alias = props.alias;
        this.desc = props.desc;
        this.value = props.value;
        this.value_obj = props.value_obj;
        this.has_html_value = props.has_html_value;
        this.field_type = props.field_type;
        this.field_data_type = props.field_data_type;
        this.sequence = props.sequence;
        this.image = props.image;
    }

    public BrandMetafieldId(): string {
        return this.id;
    }
    public BrandMetafieldName(): string {
        return this.name;
    }
    public BrandMetafieldAlias(): string {
        return this.alias;
    }
    public BrandMetafieldDesc(): string {
        return this.desc;
    }
    public BrandMetafieldValue(): string {
        return this.value;
    }
    public get BrandMetafieldValueObj(): BrandMetafieldValueObj[] {
        return (this.value_obj || []).map(
            (item: any) => new BrandMetafieldValueObj(item as any)
        );
    }
    public BrandMetafieldHasHtmlValue(): boolean {
        return this.has_html_value;
    }
    public BrandMetafieldFieldType(): string {
        return this.field_type;
    }
    public BrandMetafieldFieldDataType(): string {
        return this.field_data_type;
    }
    public BrandMetafieldSequence(): number {
        return this.sequence;
    }
    public get BrandMetafieldImage(): BrandMedia[] {
        return (this.image || []).map(
            item => new BrandMedia(item as any)
        );
    }
}
