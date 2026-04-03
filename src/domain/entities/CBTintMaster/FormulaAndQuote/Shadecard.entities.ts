export interface I_GetShadecardValue {
    scb_shade_card: string;
}

export class ShadecardEntities {
    private readonly scb_shade_card: string;

    constructor(props: I_GetShadecardValue) {
        this.scb_shade_card = props.scb_shade_card;
    }

    public get SCB_Shade_Card(): string {
        return this.scb_shade_card;
    }

}