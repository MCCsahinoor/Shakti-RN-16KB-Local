import { GetSchemeListVrDataProps } from "./GetSchemeListVrData";

export interface GetSchemeListVrDSProps {
    Key: string;
    Value: GetSchemeListVrDataProps[];
}

export class GetSchemeListVrDS {
    private readonly Key: string;
    private readonly Value: GetSchemeListVrDataProps[];

    constructor(props: GetSchemeListVrDSProps) {
        this.Key = props.Key;
        this.Value = props.Value;
    }

    public get KeyItem(): string {
        return this.Key;
    }
}