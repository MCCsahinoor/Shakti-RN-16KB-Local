import { DisplaySchemeSlotListDataProps } from "./DisplaySchemeSlotListData";

export interface GetDisplaySchemeSlotListDsProps {
    Key: string;
    Value: DisplaySchemeSlotListDataProps[];
}

export class GetDisplaySchemeSlotListDs {
    private readonly Key: string;
    private readonly Value: DisplaySchemeSlotListDataProps[];

    constructor(props: GetDisplaySchemeSlotListDsProps) {
        this.Key = props.Key;
        this.Value = props.Value;
    }

    public get KeyItem(): string {
        return this.Key;
    }
}