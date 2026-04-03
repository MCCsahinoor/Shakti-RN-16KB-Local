export interface ShadeListProps {
    shade_card_desc: string
    shade_card_id: number
    shade_code: string
    shade_color_b: number
    shade_color_g: number
    shade_color_r: number
    shade_name: string
    shade_type: string

}


export class ShadeData {
    private readonly shade_card_desc: string;
    private readonly shade_card_id: number;
    private readonly shade_code: string;
    private readonly shade_color_b: number;
    private readonly shade_color_g: number;
    private readonly shade_color_r: number;
    private readonly shade_name: string;
    private readonly shade_type: string;


    constructor(props: ShadeListProps) {
        this.shade_card_desc = props.shade_card_desc;
        this.shade_card_id = props.shade_card_id;
        this.shade_code = props.shade_code;
        this.shade_color_b = props.shade_color_b;
        this.shade_color_g = props.shade_color_g;
        this.shade_color_r = props.shade_color_r;
        this.shade_name = props.shade_name;
        this.shade_type = props.shade_type;
    }
    public get ShadeCardDesc(): string {
        return this.shade_card_desc;
    }
    public get ShadeCardId(): number {
        return this.shade_card_id;
    }
    public get ShadeCode(): string {
        return this.shade_code;
    }
    public get ShadeColorB(): number {
        return this.shade_color_b;
    }
    public get ShadeColorG(): number {
        return this.shade_color_g;
    }
    public get ShadeColorR(): number {
        return this.shade_color_r;
    }
    public get ShadeName(): string {
        return this.shade_name;
    }
    public get ShadeType(): string {
        return this.shade_type;
    }

}