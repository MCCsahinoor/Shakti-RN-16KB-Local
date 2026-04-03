export interface SchemeListDataProps {
    sch_scheme_name: string,
    sch_scheme_code: string,
    doc_url: string,
    period: string,
  
}
export class SchemeListData {
    private readonly sch_scheme_name: string;
    private readonly sch_scheme_code: string;
    private readonly doc_url: string;
    private readonly period: string;
  

    constructor(props: SchemeListDataProps) {
        this.sch_scheme_name = props.sch_scheme_name;
        this.sch_scheme_code = props.sch_scheme_code;
        this.doc_url = props.doc_url;
        this.period = props.period;
    
    }

    public get SchemeListDataName(): string {
        return this.sch_scheme_name ;
    }

    public get SchemeListDataCode(): string {
        return this.sch_scheme_code;
    }
    public get ShadeListDataUrl(): string {
        return this.doc_url;
    }

    public get SchemeListDataperiod (): string {
        return this.period ;
    }


}