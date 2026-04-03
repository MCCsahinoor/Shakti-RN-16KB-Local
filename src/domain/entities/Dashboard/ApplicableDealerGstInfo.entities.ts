export interface IApplicableDealerGstInfo {
    year: number;
    month: number;
    dealer_code: string;
    gst_cn_yn: string;
    current_mnth: string;
}

export class ApplicableDealerGstInfo {
    private readonly year: number;
    private readonly month: number;
    private readonly dealer_code: string;
    private readonly gst_cn_yn: string;
    private readonly current_mnth: string;

    constructor(props: IApplicableDealerGstInfo) {
        this.year = props.year;
        this.month = props.month;
        this.dealer_code = props.dealer_code;
        this.gst_cn_yn = props.gst_cn_yn;
        this.current_mnth = props.current_mnth;
    }

    public get Year() {
        return this.year;
    }

    public get Month() {
        return this.month;
    }

    public get DealerCode() {
        return this.dealer_code;
    }

    public get GstCnYn() {
        return this.gst_cn_yn;
    }

    public get CurrentMonth() {
        return this.current_mnth;
    }
}