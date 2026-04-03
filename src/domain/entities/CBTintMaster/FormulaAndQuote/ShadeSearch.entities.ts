export interface I_ShadeSearchValue {
    scb_clr_code: string;
    scb_clr_name: string;
    RGB: string;
    bc_shade_card: string;
}

export class ShadeSearchEntities {
    private readonly scb_clr_code: string;
    private readonly scb_clr_name: string;
    private readonly RGB: string;
    private readonly bc_shade_card: string;

    constructor(props: I_ShadeSearchValue) {
        this.scb_clr_code = props.scb_clr_code;
        this.scb_clr_name = props.scb_clr_name;
        this.RGB = props.RGB;
        this.bc_shade_card = props.bc_shade_card;
    }

    public get SCB_Clr_Code(): string {
        return this.scb_clr_code;
    }

    public get SCB_Clr_Name(): string {
        return this.scb_clr_name;
    }

    public get RGBCode(): string {
        return this.RGB;
    }

    public get BC_Shade_Card(): string {
        return this.bc_shade_card;
    }

}