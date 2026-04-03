export interface GetSchemeListVrDataProps {
    painter_name: string,
    eh_painter_mobile: string,
    e_eligible_vol: number,
    e_eligible_amount: number
}
export class GetSchemeListVrData {
    private readonly painter_name: string;
    private readonly eh_painter_mobile: string;
    private readonly e_eligible_vol: number;
    private readonly e_eligible_amount: number;

    constructor(props: GetSchemeListVrDataProps) {
        this.painter_name = props.painter_name;
        this.eh_painter_mobile = props.eh_painter_mobile;
        this.e_eligible_vol = props.e_eligible_vol;
        this.e_eligible_amount = props.e_eligible_amount;
    }

    public get PainterName(): string {
        return this.painter_name;
    }
    public get EhPainterMobile(): string {
        return this.eh_painter_mobile;
    }

    public get EligibleVol(): number {
        return this.e_eligible_vol;
    }

    public get EligibleAmount(): number {
        return this.e_eligible_amount;
    }

}