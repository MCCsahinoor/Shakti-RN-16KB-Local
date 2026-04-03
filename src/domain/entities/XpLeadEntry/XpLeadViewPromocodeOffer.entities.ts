export interface IViewPromocodeOfferResult {
    Ds: Array<{
        od_srl_no: number;
        od_description: string;
        oh_offer_name: string;
        ok_promo_code: string;
    }>;
    Msg?: string;
}

export class ViewPromocodeOffer {
    private readonly od_srl_no: number;
    private readonly od_description: string;
    private readonly oh_offer_name: string;
    private readonly ok_promo_code: string;

    constructor(data: any) {
        this.od_srl_no = Number(data?.od_srl_no ?? 0);
        this.od_description = String(data?.od_description ?? '');
        this.oh_offer_name = String(data?.oh_offer_name ?? '');
        this.ok_promo_code = String(data?.ok_promo_code ?? '');
    }

    public get SrlNo(): number {
        return this.od_srl_no;
    }
    public get Description(): string {
        return this.od_description;
    }
    public get OfferName(): string {
        return this.oh_offer_name;
    }
    public get PromoCode(): string {
        return this.ok_promo_code;
    }
}

export class ViewPromocodeOfferResponse {
    private readonly offers: ViewPromocodeOffer[];
    private readonly msg: string;

    constructor(data: any) {
        // Support both shapes:
        // 1) [{ Key: 'Ds', Value: [...] }, { Key: 'Msg', Value: '...' }]
        // 2) { Ds: [...], Msg: '...' }
        if (Array.isArray(data)) {
            const msgFromArray = data.find((item: any) => item?.Key === 'Msg')?.Value || '';
            const dsFromArray = data.find((item: any) => item?.Key === 'Ds')?.Value || [];
            this.msg = msgFromArray || '';
            this.offers = (dsFromArray || []).map((item: any) => new ViewPromocodeOffer({...item}));
        } else if (data && typeof data === 'object') {
            this.msg = data.Msg?.en || '';
            const ds = data.Ds || [];
            this.offers = (ds || []).map((item: any) => new ViewPromocodeOffer({...item}));
        } else {
            this.msg = '';
            this.offers = [];
        }
    }

    public get Offers(): ViewPromocodeOffer[] {
        return this.offers;
    }
    public get Msg(): string {
        return this.msg;
    }
}