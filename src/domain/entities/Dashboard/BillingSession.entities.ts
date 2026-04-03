export interface IBillingSessionData {
    Key: string;
    Value: string;
}

export class BillingSession {
    private readonly BillingURL: string;
    private readonly CompletionURL: string;

    constructor(props: IBillingSessionData[]) {
        const billingUrlData = props.find(item => item.Key === 'Billing_URL');
        const completionUrlData = props.find(item => item.Key === 'Completion_URL');

        this.BillingURL = billingUrlData?.Value || '';
        this.CompletionURL = completionUrlData?.Value || '';
    }

    public get Billing_URL(): string {
        return this.BillingURL;
    }

    public get Completion_URL(): string {
        return this.CompletionURL;
    }
}