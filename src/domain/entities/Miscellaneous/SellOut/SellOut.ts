export interface SellOutProps {
  sch_scheme_name: string;
  dst_staff_name: string;
  sch_scheme_code: string;
  doc_url: string;
  period: string;
}

export class SellOutdata {
  private readonly sch_scheme_name: string;
  private readonly dst_staff_name: string;
  private readonly sch_scheme_code: string;
  private readonly doc_url: string;
  private readonly period: string;

  constructor(props: SellOutProps) {
    this.sch_scheme_name = props.sch_scheme_name;
    this.dst_staff_name = props.dst_staff_name;
    this.sch_scheme_code = props.sch_scheme_code;
    this.doc_url = props.doc_url;
    this.period = props.period;
  }

  public get schemeName(): string {
    return this.sch_scheme_name;
  }

  public get dstStaffName(): string {
    return this.dst_staff_name;
  }

  public get schemeCode(): string {
    return this.sch_scheme_code;
  }

  public get docUrl(): string {
    return this.doc_url;
  }

  public get PeriodTime(): string {
    return this.period;
  }
}
