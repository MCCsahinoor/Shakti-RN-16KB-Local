export interface DealerScratchcardGetPendingDataProps {
    eh_hdr_id: number,
    eh_total_amount: number,
    desc: string,
    display_id: string,
    dt: string,
    character_stamp: string,
    gift_card_yn: string,
    gift_desc: string,
    gift_img: string,
    future_card_yn: string,
    future_card_msg: string
}
export class DealerScratchcardGetPendingData {
    private readonly eh_hdr_id: number;
    private readonly eh_total_amount: number;
    private readonly desc: string;
    private readonly display_id: string;
    private readonly dt: string;
    private readonly character_stamp: string;
    private readonly gift_card_yn: string;
    private readonly gift_desc: string;
    private readonly gift_img: string;
    private readonly future_card_yn: string;
    private readonly future_card_msg: string;

    constructor(props: DealerScratchcardGetPendingDataProps) {
        this.eh_hdr_id = props.eh_hdr_id;
        this.eh_total_amount = props.eh_total_amount;
        this.desc = props.desc;
        this.display_id = props.display_id;
        this.dt = props.dt;
        this.character_stamp = props.character_stamp;
        this.gift_card_yn = props.gift_card_yn;
        this.gift_desc = props.gift_desc;
        this.gift_img = props.gift_img;
        this.future_card_yn = props.future_card_yn;
        this.future_card_msg = props.future_card_msg;
    }

    public get EhHdrId(): number {
        return this.eh_hdr_id;
    }
    public get EhTotalAmount(): number {
        return this.eh_total_amount;
    }

    public get Desc(): string {
        return this.desc;
    }

    public get DisplayId(): string {
        return this.display_id;
    }

    public get Dt(): string {
        return this.dt;
    }

    public get CharacterStamp(): string {
        return this.character_stamp;
    }

    public get GiftCardYn(): string {
        return this.gift_card_yn;
    }

    public get GiftDesc(): string {
        return this.gift_desc;
    }

    public get GiftImg(): string {
        return this.gift_img;
    }

    public get FutureCardYn(): string {
        return this.future_card_yn;
    }

    public get FutureCardMsg(): string {
        return this.future_card_msg;
    }
}