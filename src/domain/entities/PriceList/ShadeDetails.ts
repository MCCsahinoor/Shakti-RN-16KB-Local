


export interface ShadeDetailsProps {
    shd_code: string;
    shd_desc: string;
}


export class PriceShadeData {
    private readonly shd_code: string;
    private readonly shd_desc: string;


    constructor(props: ShadeDetailsProps) {
        this.shd_code = props.shd_code;
        this.shd_desc = props.shd_desc;

    }

    public get ShadeId(): string {
        return this.shd_code;
    }

    public get ShadeName(): string {
        return this.shd_desc;
    }



}