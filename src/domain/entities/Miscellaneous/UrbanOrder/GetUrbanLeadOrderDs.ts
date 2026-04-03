import { GetUrbanLeadOrderDataProps } from "./GetUrbanLeadOrderData";

export interface GetUrbanLeadOrderDsProps {
    Key: string;
    Value: GetUrbanLeadOrderDataProps[];
}

export class GetUrbanLeadOrderDs {
    private readonly Key: string;
    private readonly Value: GetUrbanLeadOrderDataProps[];

    constructor(props: GetUrbanLeadOrderDsProps) {
        this.Key = props.Key;
        this.Value = props.Value;
    }

    public get KeyItem(): string {
        return this.Key;
    }
}