import { GetPaymentTermListVrDataProps } from "./GetPaymentTermListVrData";

export interface GetPaymentTermListVrDsProps {
    Key: string;
    Value: GetPaymentTermListVrDataProps[];
}

export class GetPaymentTermListVrDs {
    private readonly Key: string;
    private readonly Value: GetPaymentTermListVrDataProps[];

    constructor(props: GetPaymentTermListVrDsProps) {
        this.Key = props.Key;
        this.Value = props.Value;
    }

    public get KeyItem(): string {
        return this.Key;
    }
}