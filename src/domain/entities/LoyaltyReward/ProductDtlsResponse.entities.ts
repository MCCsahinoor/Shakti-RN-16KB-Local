export interface IProductDtlsItem {
    product_id: number
    product_sku: string
    product_brand_name: string
    product_name: string
    product_short_desc: string
    product_full_desc: string
    product_type: string
    price_type: string
    price_denominations: string
    price_min: number
    price_max: number
    price_currency_code: string
    price_currency_symbol: string
    price_currency_numeric_code: number
    img_thumbnail: string
    img_mobile: string
    img_base: string
    img_small: string
}

export class GiftCardProductDtlsItem {
    private readonly product_id: number;
    private readonly product_sku: string;
    private readonly product_brand_name: string;
    private readonly product_name: string;
    private readonly product_short_desc: string;
    private readonly product_full_desc: string;
    private readonly product_type: string;
    private readonly price_type: string;
    private readonly price_denominations: string;
    private readonly price_min: number;
    private readonly price_max: number;
    private readonly price_currency_code: string;
    private readonly price_currency_symbol: string;
    private readonly price_currency_numeric_code: number;
    private readonly img_thumbnail: string;
    private readonly img_mobile: string;
    private readonly img_base: string;
    private readonly img_small: string;

    constructor(props: IProductDtlsItem) {
        this.product_id = props.product_id || 0;
        this.product_sku = props.product_sku || '';
        this.product_brand_name = props.product_brand_name || '';
        this.product_name = props.product_name || '';
        this.product_short_desc = props.product_short_desc || '';
        this.product_full_desc = props.product_full_desc || '';
        this.product_type = props.product_type || '';
        this.price_type = props.price_type || '';
        this.price_denominations = props.price_denominations || '';
        this.price_min = props.price_min || 0;
        this.price_max = props.price_max || 0;
        this.price_currency_code = props.price_currency_code || '';
        this.price_currency_symbol = props.price_currency_symbol || '';
        this.price_currency_numeric_code = props.price_currency_numeric_code || 0;
        this.img_thumbnail = props.img_thumbnail || '';
        this.img_mobile = props.img_mobile || '';
        this.img_base = props.img_base || '';
        this.img_small = props.img_small || '';
    }

    public get ProductId(): number {
        return this.product_id;
    }

    public get ProductSku(): string {
        return this.product_sku;
    }

    public get ProductBrandName(): string {
        return this.product_brand_name;
    }

    public get ProductName(): string {
        return this.product_name;
    }

    public get ProductFullDesc(): string {
        return this.product_full_desc;
    }

    public get ProductShortDesc(): string {
        return this.product_short_desc;
    }

    public get ProductType(): string {
        return this.product_type;
    }

    public get ImgThumbnail(): string {
        return this.img_thumbnail;
    }

    public get PriceType(): string {
        return this.price_type;
    }

    public get PriceDenominations(): string {
        return this.price_denominations;
    }

    public get PriceMin(): number {
        return this.price_min;
    }

    public get PriceMax(): number {
        return this.price_max;
    }

    public get PriceCurrencyCode(): string {
        return this.price_currency_code;
    }

    public get PriceCurrencySymbol(): string {
        return this.price_currency_symbol;
    }

    public get PriceCurrencyNumericCode(): number {
        return this.price_currency_numeric_code;
    }

    public get ImgMobile(): string {
        return this.img_mobile;
    }

    public get ImgBase(): string {
        return this.img_base;
    }

    public get ImgSmall(): string {
        return this.img_small;
    }
}

export interface IProductDtlsResponse {
    GiftCardProductDtls: GiftCardProductDtlsItem[];
}

export interface IProductDtlsResponseData {
    Key: string;
    Value?: IProductDtlsItem[];
}

export class ProductDtlsResponse {
    private readonly GiftCardProductDtls: GiftCardProductDtlsItem[];

    constructor(data: IProductDtlsResponseData[]) {
        this.GiftCardProductDtls =
            data
                .find(item => item.Key === 'Table0')
                ?.Value?.map((item: IProductDtlsItem) => new GiftCardProductDtlsItem(item)) || [];
    }

    public get ProductDtls(): GiftCardProductDtlsItem[] {
        return this.GiftCardProductDtls;
    }
}
