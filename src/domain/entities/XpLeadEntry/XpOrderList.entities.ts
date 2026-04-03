export interface IXpOrderListResponse {
    oh_id: string;
    item_id: string;
    item_name: string;
    item_sku: string;
    qty: number;
    final_value: number;
}

export class XpOrderListResponse {
    private readonly data: IXpOrderListResponse;
    constructor(props: Partial<IXpOrderListResponse> = {}) {
        this.data = {
            oh_id: props.oh_id || '',
            item_id: props.item_id || '',
            item_name: props.item_name || '',
            item_sku: props.item_sku || '',
            qty: props.qty || 0,
            final_value: props.final_value || 0,
        };  
    }
    public get Data(): IXpOrderListResponse {
        return this.data;
    }
    public get OhId(): string {
        return this.data.oh_id;
    }
    public get ItemId(): string {
        return this.data.item_id;
    }
    public get ItemName(): string {
        return this.data.item_name;
    }
    public get ItemSku(): string {
        return this.data.item_sku;
    }
    public get Qty(): number {
        return this.data.qty;
    }
    public get FinalValue(): number {
        return this.data.final_value;
    }

}

export interface IXpOrderDetailsResponse {
    orderDetails: XpOrderListResponse[];
}

export class XpOrderDetailsResponse {
    private readonly orderDetails: IXpOrderDetailsResponse[];
    constructor(data: any[]) {
        this.orderDetails = data.find
        (item => item.Key === 'Table0')?.Value?.map
        ((item: any) => new XpOrderListResponse(item)) || [];
    }

    public get OrderDetails(): IXpOrderDetailsResponse[] {
        return this.orderDetails;
    }
}