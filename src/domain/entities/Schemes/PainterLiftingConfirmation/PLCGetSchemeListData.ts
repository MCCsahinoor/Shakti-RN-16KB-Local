export interface PLCGetSchemeListDataProps {
    sch_scheme_id: number,
    sch_scheme_name: string,
    sch_scheme_code: string,
    doc_url: string,
    period: string
}
export class PLCGetSchemeListData {
    private readonly sch_scheme_id: number;
    private readonly sch_scheme_name: string;
    private readonly sch_scheme_code: string;
    private readonly doc_url: string;
    private readonly period: string;

    constructor(props: PLCGetSchemeListDataProps) {
        this.sch_scheme_id = props.sch_scheme_id;
        this.sch_scheme_name = props.sch_scheme_name;
        this.sch_scheme_code = props.sch_scheme_code;
        this.doc_url = props.doc_url;
        this.period = props.period;
    }

    public get SchSchemeId(): number {
        return this.sch_scheme_id;
    }
    public get SchSchemeName(): string {
        return this.sch_scheme_name;
    }

    public get SchSchemeCode(): string {
        return this.sch_scheme_code;
    }

    public get DocUrl(): string {
        return this.doc_url;
    }

    public get Period(): string {
        return this.period;
    }

}