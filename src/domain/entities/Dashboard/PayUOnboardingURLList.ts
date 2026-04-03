import { PayUOnboardingURLDs } from "./PayUOnboardingURLDs";


export interface PayUOnboardingURLListProps {
    UserValid: string;
    NoOfRecord: number;
    Ds: PayUOnboardingURLDs[]
}

export class PayUOnboardingURLList {
    private readonly UserValid: string;
    private readonly NoOfRecord: number;
    private readonly Ds: PayUOnboardingURLDs[];

    constructor(props: PayUOnboardingURLListProps) {
        this.UserValid = props.UserValid;
        this.NoOfRecord = props.NoOfRecord;
        this.Ds = props.Ds;
    }
    public get PayUOnboardingURLListUserValid(): string {
        return this.UserValid;
    }

    public get PayUOnboardingURLListNoOfRecord(): number {
        return this.NoOfRecord;
    }


    public get ListDs(): PayUOnboardingURLDs[] {
        return this.Ds.map((item) => new PayUOnboardingURLDs(item as any));
    }

}