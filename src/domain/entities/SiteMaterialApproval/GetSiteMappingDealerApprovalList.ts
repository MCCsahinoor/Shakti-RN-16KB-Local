import { GetSiteMappingDealerApprovalData, GetSiteMappingDealerApprovalDataProps } from "./GetSiteMappingDealerApprovalData";


export interface GetSiteMappingDealerApprovalListProps {
    UserValid: string;
    NoOfRecord: number;
    Ds: GetSiteMappingDealerApprovalDataProps[]
}

export class GetSiteMappingDealerApprovalList {
    private readonly UserValid: string;
    private readonly NoOfRecord: number;
    private readonly Ds: GetSiteMappingDealerApprovalDataProps[];

    constructor(props: GetSiteMappingDealerApprovalListProps) {
        this.UserValid = props.UserValid;
        this.NoOfRecord = props.NoOfRecord;
        this.Ds = props.Ds;
    }
    public get SchemeListUserValid(): string {
        return this.UserValid;
    }

    public get SchemeListNoOfRecord(): number {
        return this.NoOfRecord;
    }


    public get ListDs(): GetSiteMappingDealerApprovalData[] {
        return this.Ds.map((item) => new GetSiteMappingDealerApprovalData(item));
    }

}