export interface GetDealerScratchcardGetConsumedDataProps {
    eh_hdr_id: number,
    eh_total_amount: number,
    desc: string,
    display_id: string,
    dt: string,
    transfer_status: string
}
export class GetDealerScratchcardGetConsumedData {
    private readonly eh_hdr_id: number;
    private readonly eh_total_amount: number;
    private readonly desc: string;
    private readonly display_id: string;
    private readonly dt: string;
    private readonly transfer_status: string;

    constructor(props: GetDealerScratchcardGetConsumedDataProps) {
        this.eh_hdr_id = props.eh_hdr_id;
        this.eh_total_amount = props.eh_total_amount;
        this.desc = props.desc;
        this.display_id = props.display_id;
        this.dt = props.dt;
        this.transfer_status = props.transfer_status;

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
        return this.display_id;
    }
    public get TransferStatus(): string {
        return this.transfer_status;
    }

}