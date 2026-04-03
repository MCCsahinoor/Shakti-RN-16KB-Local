import { ValidateTrialTokenData, ValidateTrialTokenDataProps } from "./ValidateTrialTokenData";

export interface ValidateTrialTokenDsProps {
    Key: string;
    Value: ValidateTrialTokenDataProps[];
}

export class ValidateTrialTokenDs {
    private readonly Key: string;
    private readonly Value: ValidateTrialTokenDataProps[];

    constructor(props: ValidateTrialTokenDsProps) {
        this.Key = props.Key;
        this.Value = props.Value;
    }

    public get KeyItem(): string {
        return this.Key;
    }
}