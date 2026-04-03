export interface PayUOnboardingURLDataProps {
    url: string;
    OnboardedYN: string;
    VisibleYN: string;
}
export class PayUOnboardingURLData {
    private readonly url: string;
    private readonly OnboardedYN: string;
    private readonly VisibleYN: string;

    constructor(props: PayUOnboardingURLDataProps) {
        this.url = props.url;
        this.OnboardedYN = props.OnboardedYN;
        this.VisibleYN = props.VisibleYN;
    }

    public get PayUOnboardingURLUrl(): string {
        return this.url;
    }

    public get PayUOnboardingURLOnboardedYN(): string {
        return this.OnboardedYN;
    }

    public get PayUOnboardingURLVisibleYN(): string {
        return this.VisibleYN;
    }

}