export interface IXpLeadTypeResponse {
    lov_type: string;
    lov_code: string;
    lov_value: string;
}

export class XpLeadTypeResponse {
    private readonly lov_type: string;
    private readonly lov_code: string;
    private readonly lov_value: string;

    constructor(props: IXpLeadTypeResponse) {
        this.lov_type = props.lov_type||'';
        this.lov_code = props.lov_code||'';
        this.lov_value = props.lov_value||'';
    }

    public get LovType(): string {
        return this.lov_type;
    }
    public get LovCode(): string {
        return this.lov_code;
    }
    public get LovValue(): string {
        return this.lov_value;
    }

}

export interface IXpLeadTypeListResponse {
    leadTypeList: IXpLeadTypeResponse[];
}

export class XpLeadTypeListResponse {
    private readonly leadTypeList: IXpLeadTypeResponse[];

    constructor(data: any[]) {
        this.leadTypeList = data.find
        (item => item.Key === 'Table0')?.Value?.map((item: any) => new XpLeadTypeResponse(item)) || [];
    }

    public get LeadTypeList(): IXpLeadTypeResponse[] {
        return this.leadTypeList;
    }
}