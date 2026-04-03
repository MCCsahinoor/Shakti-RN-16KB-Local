import { GetIdeaLeadListDataProps } from "./GetIdeaLeadListData";

export interface GetIdeaLeadListDsProps {
    Key: string;
    Value: GetIdeaLeadListDataProps[];
}

export class GetIdeaLeadListDs {
    private readonly Key: string;
    private readonly Value: GetIdeaLeadListDataProps[];

    constructor(props: GetIdeaLeadListDsProps) {
        this.Key = props.Key;
        this.Value = props.Value;
    }

    public get KeyItem(): string {
        return this.Key;
    }
}