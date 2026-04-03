export interface IXpLeadDashboardResponse {
    header: string;
    value: number;
}

export class XpLeadDashboardResponse {
    private readonly header: string;
    private readonly value: number;

    constructor(props: IXpLeadDashboardResponse) {
        this.header = props.header || '';
        this.value = props.value || 0;
    }

    public get Header(): string {
        return this.header;
    }
    public get Value(): number {
        return this.value;
    }
}

export interface IXpLeadDashboardListResponse {
    leadDashboardList: IXpLeadDashboardResponse[];
}

export class XpLeadDashboardListResponse {
    private readonly leadDashboardList: IXpLeadDashboardResponse[];

    constructor(data: any[]) {
        this.leadDashboardList = data.find
        (item => item.Key === 'Table0')?.Value?.map((item: any) => new XpLeadDashboardResponse(item)) || [];
    }
    public get LeadDashboardList(): IXpLeadDashboardResponse[] {
        return this.leadDashboardList;
    }
}