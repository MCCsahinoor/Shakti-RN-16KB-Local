export interface IXpLeadQuotationListResponse {
    quot_id: number;
    final_amount: number;
    ld_lead_id: string;
    PDF_Link: string;
    qm_quot_status: string;
    qm_quot_types: string;
    qm_quot_date: string;
}

export class XpLeadQuotationListResponse {
    private readonly data: IXpLeadQuotationListResponse;
    constructor(props: Partial<IXpLeadQuotationListResponse> = {}) {
        this.data = {
            quot_id: props.quot_id || 0,
            final_amount: props.final_amount || 0,
            ld_lead_id: props.ld_lead_id || '',
            PDF_Link: props.PDF_Link || '',
            qm_quot_status: props.qm_quot_status || '',
            qm_quot_types: props.qm_quot_types || '',
            qm_quot_date: props.qm_quot_date || '',
        };
    }
    public get Data(): IXpLeadQuotationListResponse {
        return this.data;
    }
    public get QuotId(): number {
        return this.data.quot_id;
    }
    public get FinalAmount(): number {
        return this.data.final_amount;
    }
    public get LeadId(): string {
        return this.data.ld_lead_id;
    }
    public get PdfLink(): string {
        return this.data.PDF_Link;
    }
    public get QuotationStatus(): string {
        return this.data.qm_quot_status;
    }
    public get QuotationTypes(): string {
        return this.data.qm_quot_types;
    }
    public get QuotationDate(): string {
        return this.data.qm_quot_date;
    }
}