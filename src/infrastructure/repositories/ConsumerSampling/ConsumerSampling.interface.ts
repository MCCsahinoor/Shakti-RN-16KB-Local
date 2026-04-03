export interface IConsumerSamplingDetailsResponse {
    Key: string;
    Value: Value[];
}

export interface Value {
    samp_id?: number;
    regn_new?: string;
    depot_name?: string;
    depot_code?: string;
    dealer_code?: null;
    dealer_name?: string;
    display_id?: string;
    samp_date?: string;
    painter_name?: string;
    customer_name?: string;
    customer_phone_no?: string;
    customer_address?: string;
    customer_pincode?: string;
    som_order_id?: number;
    som_date?: string;
    CN_number?: string;
    CN_date?: string;
    sku_desc?: string;
    brand_desc?: string;
    csd_shade_name?: string;
    site_img?: string;
}
