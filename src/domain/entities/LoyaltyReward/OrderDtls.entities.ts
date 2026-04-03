export interface IOrderDtlsItem {
    dealer_code: string
    address_firstname: string
    address_lastname: string
    address_telephone: string
    address_email: string
    order_refno: string
    order_status: string
    ordered_on: string
    product_id: number
    product_sku: string
    product_price: number
    order_qty: number
    order_total_amt: number
    product_name: string
    product_short_desc: string
    product_price_currency_code: string
    product_price_currency_symbol: string
    product_img_thumbnail: string
    show_card_yn: string;
}

export class OrderDtlsItem {
    private readonly dealer_code: string;
    private readonly address_firstname: string;
    private readonly address_lastname: string;
    private readonly address_telephone: string;
    private readonly address_email: string;
    private readonly order_refno: string;
    private readonly order_status: string;
    private readonly ordered_on: string;
    private readonly product_id: number;
    private readonly product_sku: string;
    private readonly product_price: number;
    private readonly order_qty: number;
    private readonly order_total_amt: number;
    private readonly product_name: string;
    private readonly product_short_desc: string;
    private readonly product_price_currency_code: string;
    private readonly product_price_currency_symbol: string;
    private readonly product_img_thumbnail: string;
    private readonly show_card_yn: string;

    constructor(props: IOrderDtlsItem) {
        this.dealer_code = props.dealer_code || '';
        this.address_firstname = props.address_firstname || '';
        this.address_lastname = props.address_lastname || '';
        this.address_telephone = props.address_telephone || '';
        this.address_email = props.address_email || '';
        this.order_refno = props.order_refno || '';
        this.order_status = props.order_status || '';
        this.ordered_on = props.ordered_on || '';
        this.product_id = props.product_id || 0;
        this.product_sku = props.product_sku || '';
        this.product_price = props.product_price || 0;
        this.order_qty = props.order_qty || 0;
        this.order_total_amt = props.order_total_amt || 0;
        this.product_name = props.product_name || '';
        this.product_short_desc = props.product_short_desc || '';
        this.product_price_currency_code = props.product_price_currency_code || '';
        this.product_price_currency_symbol = props.product_price_currency_symbol || '';
        this.product_img_thumbnail = props.product_img_thumbnail || '';
        this.show_card_yn = props.show_card_yn || '';
    }

    public get DealerCode(): string {
        return this.dealer_code;
    }

    public get AddressFirstName(): string {
        return this.address_firstname;
    }

    public get AddressLastName(): string {
        return this.address_lastname;
    }

    public get AddressTelephone(): string {
        return this.address_telephone;
    }

    public get AddressEmail(): string {
        return this.address_email;
    }

    public get OrderRefNo(): string {
        return this.order_refno;
    }

    public get OrderStatus(): string {
        return this.order_status;
    }

    public get OrderedOn(): string {
        return this.ordered_on;
    }

    public get ProductId(): number {
        return this.product_id;
    }

    public get ProductSku(): string {
        return this.product_sku;
    }

    public get ProductPrice(): number {
        return this.product_price;
    }

    public get OrderQty(): number {
        return this.order_qty;
    }

    public get OrderTotalAmt(): number {
        return this.order_total_amt;
    }

    public get ProductName(): string {
        return this.product_name;
    }

    public get ProductShortDesc(): string {
        return this.product_short_desc;
    }

    public get ProductPriceCurrencyCode(): string {
        return this.product_price_currency_code;
    }

    public get ProductPriceCurrencySymbol(): string {
        return this.product_price_currency_symbol;
    }

    public get ProductImgThumbnail(): string {
        return this.product_img_thumbnail;
    }

    public get ShowCardYN(): string {
        return this.show_card_yn;
    }
}

export interface IOrderDtlsResponse {
    OrderDtls: OrderDtlsItem[];
}

export interface IOrderDtlsResponseData {
    Key: string;
    Value?: IOrderDtlsItem[];
}

export class OrderDtlsResponse {
    private readonly OrderDtls: OrderDtlsItem[];

    constructor(data: IOrderDtlsResponseData[]) {
        this.OrderDtls =
            data
                .find(item => item.Key === 'Table0')
                ?.Value?.map((item: IOrderDtlsItem) => new OrderDtlsItem(item)) || [];
    }

    public get OrderDetails(): OrderDtlsItem[] {
        return this.OrderDtls;
    }
}   
