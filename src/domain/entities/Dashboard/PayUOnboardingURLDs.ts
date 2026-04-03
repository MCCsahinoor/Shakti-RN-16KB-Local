import { PayUOnboardingURLDataProps } from "./PayUOnboardingURLData";

export interface PayUOnboardingURLDsProps {
    Key: string;
    Value: PayUOnboardingURLDataProps[];
}

export class PayUOnboardingURLDs {
    private readonly Key: string;
    private readonly Value: PayUOnboardingURLDataProps[];

    constructor(props: PayUOnboardingURLDsProps) {
        this.Key = props.Key;
        this.Value = props.Value;
    }

    public get PayUOnboardingURLDsKey(): string {
        return this.Key;
    }

    public get PayUOnboardingURLDsValue(): PayUOnboardingURLDataProps[] {
        return this.Value;
    }
}