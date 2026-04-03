export interface IConsumerSamplingProduct {
    sku_desc: string;
    brand_desc: string;
    csd_shade_name: string;
}

export class ConsumerSamplingProduct {
    private readonly sku_desc: string;
    private readonly brand_desc: string;
    private readonly csd_shade_name: string;

    constructor(props: IConsumerSamplingProduct) {
        this.sku_desc = props.sku_desc;
        this.brand_desc = props.brand_desc;
        this.csd_shade_name = props.csd_shade_name;
    }

    public get Sku_desc(): string {
        return this.sku_desc;
    }

    public get Brand_desc(): string {
        return this.brand_desc;
    }

    public get Csd_shade_name(): string {
        return this.csd_shade_name;
    }
}

export interface IConsumerSamplingImage {
    site_img: string;
}

export class ConsumerSamplingImageData {
    private readonly site_img: string;

    constructor(props: IConsumerSamplingImage) {
        this.site_img = props.site_img;
    }

    public get Site_img(): string {
        return this.site_img;
    }
}