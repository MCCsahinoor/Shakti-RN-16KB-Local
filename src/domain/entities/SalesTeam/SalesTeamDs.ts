

import { SalesTeamDataProps } from "./SalesTeamData";


export interface SalesTeamListDsProps {
    Key: string;
    Value: SalesTeamDataProps[];
}

export class SalesTeamListDs {
    private readonly Key: string;
    private readonly Value:SalesTeamDataProps[];

    constructor(props:  SalesTeamListDsProps) {
        this.Key = props.Key;
        this.Value = props.Value;
    }

    public get KeyItem(): string {
        return this.Key;
    }

  
}