import { GetUrbanLeadOrderDtlsDataProps } from "./GetUrbanLeadOrderDtlsData";

export interface GetUrbanLeadOrderDtlsDsProps {
    Key: string;
    Value: GetUrbanLeadOrderDtlsDataProps[];
}

export class GetUrbanLeadOrderDtlsDs {
    private readonly Key: string;
    private readonly Value: GetUrbanLeadOrderDtlsDataProps[];

    constructor(props: GetUrbanLeadOrderDtlsDsProps) {
        this.Key = props.Key;
        this.Value = props.Value;
    }

    public get KeyItem(): string {
        return this.Key;
    }
}