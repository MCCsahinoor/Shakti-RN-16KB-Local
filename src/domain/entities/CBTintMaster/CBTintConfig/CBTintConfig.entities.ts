export interface I_GetConfigDetailsValue {
    sku_code: string;
    prd_desc: string;
    margin: number;
}


export class GetConfigDetailsEntities {
    private sku_code: string = '';
    private prd_desc: string = '';
    private margin: number = 0;

    constructor(props: I_GetConfigDetailsValue, type: 'defaultMargin' | 'otherMargin') {
        if (type === 'defaultMargin') {
            if (!props.sku_code && !props.prd_desc) {
                this.sku_code = props.sku_code;
                this.prd_desc = props.prd_desc;
                this.margin = props.margin;
            }
        }
        else if (type === 'otherMargin') {
            if (props.sku_code && props.prd_desc) {
                this.sku_code = props.sku_code;
                this.prd_desc = props.prd_desc;
                this.margin = props.margin;
            }
        }
    }

    public get SkuCode(): string {
        return this.sku_code;
    }

    public get PrdDesc(): string {
        return this.prd_desc;
    }

    public get Margin(): number {
        return this.margin;
    }

    public set Margin(value: number | null) {
        this.Margin = value
    }

    public get AddedStatus(): boolean {
        return true;
    }
}