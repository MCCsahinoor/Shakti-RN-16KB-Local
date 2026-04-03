export interface IProductListItem {
    product_id: number
    product_sku: string
    brand_code: string
    brand_name: string
    product_name: string
    short_desc: string
    product_type: string
    img_thumbnail: string
    img_small: string
    is_active: string
}

export class GiftCardProductListItem {
    private readonly product_id: number;
    private readonly product_sku: string;
    private readonly brand_code: string;
    private readonly brand_name: string;
    private readonly product_name: string;
    private readonly short_desc: string;
    private readonly product_type: string;
    private readonly img_thumbnail: string;
    private readonly img_small: string;
    private readonly is_active: string;

    constructor(props: IProductListItem) {
        this.product_id = props.product_id || 0;
        this.product_sku = props.product_sku || '';
        this.brand_code = props.brand_code || '';
        this.brand_name = props.brand_name || '';
        this.product_name = props.product_name || '';
        this.short_desc = props.short_desc || '';
        this.product_type = props.product_type || '';
        this.img_thumbnail = props.img_thumbnail || '';
        this.img_small = props.img_small || '';
        this.is_active = props.is_active || '';
    }

    public get ProductId(): number {
        return this.product_id;
    }

    public get ProductSku(): string {
        return this.product_sku;
    }

    public get BrandCode(): string {
        return this.brand_code;
    }

    public get BrandName(): string {
        return this.brand_name;
    }

    public get ProductName(): string {
        return this.product_name;
    }

    public get ShortDesc(): string {
        return this.short_desc;
    }

    public get ProductType(): string {
        return this.product_type;
    }

    public get ImgThumbnail(): string {
        return this.img_thumbnail;
    }

    public get ImgSmall(): string {
        return this.img_small;
    }

    public get IsActive(): string {
        return this.is_active;
    }
}

export interface IProductListResponse {
    GiftCardProductList: GiftCardProductListItem[];
}
export interface IGiftCardProductResponseData {
    Key: string;
    Value?: IProductListItem[];
}
export class ProductListResponse {
    private readonly GiftCardProductList: GiftCardProductListItem[];

    constructor(data: IGiftCardProductResponseData[]) {
        this.GiftCardProductList =
            data
                .find(item => item.Key === 'Table0')
                ?.Value?.map((item: any) => new GiftCardProductListItem(item)) || [];
    }

    public get ProductList(): GiftCardProductListItem[] {
        return this.GiftCardProductList;
    }
}
