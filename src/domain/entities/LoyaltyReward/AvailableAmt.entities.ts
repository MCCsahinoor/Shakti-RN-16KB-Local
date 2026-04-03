export interface IAvailableAmtVal {
    dealer_code: string
    available_amt: number
}

export class GiftCardAvailableAmt {
    private readonly dealer_code: string;
    private readonly available_amt: number;

    constructor(props: IAvailableAmtVal) {
        this.dealer_code = props.dealer_code || '';
        this.available_amt = props.available_amt || 0;
    }

    public get DealerCode(): string {
        return this.dealer_code;
    }

    public get AvailableAmt(): number {
        return this.available_amt;
    }
}

export interface IAvailableAmtResponse {
    GiftCardAvailableAmt: GiftCardAvailableAmt[];
}
export interface IAvailableAmtResponseData {
    Key: string;
    Value?: IAvailableAmtVal[];
}

export class AvailableAmtResponse {
    private readonly GiftCardAvailableAmt: GiftCardAvailableAmt[];

    constructor(data: IAvailableAmtResponseData[]) {
        this.GiftCardAvailableAmt =
            data
                .find(item => item.Key === 'Table0')
                ?.Value?.map((item: IAvailableAmtVal) => new GiftCardAvailableAmt(item)) || [];
    }
    public get AvailableAmt(): GiftCardAvailableAmt[] {
        return this.GiftCardAvailableAmt;
    }
}
