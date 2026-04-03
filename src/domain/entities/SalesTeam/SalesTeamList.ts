




// import { SchemeListDs, SchemeListDsProps } from "./SchemeListDs";

import { SalesTeamListDs, SalesTeamListDsProps } from "./SalesTeamDs";


export interface SalesTeamListProps {
    UserValid: string;
    NoOfRecord: number;
    Ds: SalesTeamListDsProps[]
}

export class SalesTeamList  {
    private readonly UserValid: string;
    private readonly NoOfRecord: number;
    private readonly Ds: SalesTeamListDsProps[];

    constructor(props: SalesTeamListProps) {
        this.UserValid = props.UserValid;
        this.NoOfRecord = props.NoOfRecord;
        this.Ds = props.Ds;
    }
    public get SalesTeamListUserValid(): string {
        return this.UserValid;
    }

    public get SalesTeamListNoOfRecord(): number {
        return this.NoOfRecord;
    }


    public get ListDs(): any[] {
        return this.Ds.map((item: SalesTeamListDsProps) => {
            return new SalesTeamListDs(item);
        });
    }
}