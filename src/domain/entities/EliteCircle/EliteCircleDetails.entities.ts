export interface IEliteCircleDetailsProps {
    rank: number;
    dlr_name: string;
    depot: string;
    qualification_status: string;
    flag: string;
}

export class EliteCircleDetails {
    private readonly rank: number;
    private readonly dlr_name: string;
    private readonly depot: string;
    private readonly qualification_status: string;
    private readonly flag: string;

    constructor(props: IEliteCircleDetailsProps) {
        this.rank = props.rank;
        this.dlr_name = props.dlr_name;
        this.depot = props.depot;
        this.qualification_status = props.qualification_status;
        this.flag = props.flag;

    }
     
    public get Rank(): number {
        return this.rank;
    }

    public get DlrName(): string {
        return this.dlr_name;
    }
    
    public get Depot(): string {
        return this.depot;
    }

    public get QualificationStatus(): string {
        return this.qualification_status;
    }
    
    public get Flag(): string {
        return this.flag;
    }

}