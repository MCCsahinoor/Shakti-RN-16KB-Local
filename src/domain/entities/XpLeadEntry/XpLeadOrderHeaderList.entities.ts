export interface IXpLeadOrderHeaderListResponse {
    oh_id: string;
    order_id: string;
    order_date: string;
    order_stat: string;
    final_value: number;
}

export class XpLeadOrderHeaderListResponse {
    private readonly data: IXpLeadOrderHeaderListResponse;
    constructor(props: Partial<IXpLeadOrderHeaderListResponse> = {}) {
        this.data = {
            oh_id: props.oh_id || '',
            order_id: props.order_id || '',
            order_date: props.order_date || '',
            order_stat: props.order_stat || '',
            final_value: props.final_value || 0,
        };
    }
    public get Data(): IXpLeadOrderHeaderListResponse {
        return this.data;
    }
    public get OhId(): string {
        return this.data.oh_id;
    }
    public get OrderId(): string {
        return this.data.order_id;
    }
    public get OrderDate(): string {
        return this.data.order_date;
    }
    public get OrderStatus(): string {
        return this.data.order_stat;
    }
    public get FinalValue(): number {
        return this.data.final_value;
    }
}