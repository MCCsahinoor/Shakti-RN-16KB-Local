import { ValidateTrialTokenDs, ValidateTrialTokenDsProps } from "./ValidateTrialTokenDs";

export interface ValidateTrialTokenProps {
    UserValid: string;
    NoOfRecord: number;
    Ds: ValidateTrialTokenDsProps[]
}

export class ValidateTrialToken {
    private readonly UserValid: string;
    private readonly NoOfRecord: number;
    private readonly Ds: ValidateTrialTokenDsProps[];

    constructor(props: ValidateTrialTokenProps) {
        this.UserValid = props.UserValid;
        this.NoOfRecord = props.NoOfRecord;
        this.Ds = props.Ds;
    }
    public get ValidateTrialTokenUserValid(): string {
        return this.UserValid;
    }

    public get ValidateTrialTokenNoOfRecord(): number {
        return this.NoOfRecord;
    }

    public get ListDs(): ValidateTrialTokenDs[] {
        return this.Ds.map((item) => new ValidateTrialTokenDs(item));
    }

}