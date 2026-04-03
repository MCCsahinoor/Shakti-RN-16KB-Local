export interface GetMappingValueApprovalLovDtlsDataProps {
    lov_code: string,
    lov_value: string,

}

export class GetMappingValueApprovalLovDtlsData {
    private readonly lov_code: string;
    private readonly lov_value: string;


    constructor(props: GetMappingValueApprovalLovDtlsDataProps) {
        this.lov_code = props.lov_code;
        this.lov_value = props.lov_value;

    }

    public get LovCode(): string {
        return this.lov_code;
    }

    public get LovValue(): string {
        return this.lov_value;
    }
}
