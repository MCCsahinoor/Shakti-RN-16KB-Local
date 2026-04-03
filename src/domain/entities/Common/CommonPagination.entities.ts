export interface ICommonPagination {
  page_no_desc: string;
  remaining_page: number;
  tot_amt: string;
}

export class CommonPagination {
  private readonly page_no_desc: string;
  private readonly remaining_page: number;
  private readonly tot_amt: string;
  constructor(props: ICommonPagination) {
    this.page_no_desc = props.page_no_desc;
    this.remaining_page = props.remaining_page;
    this.tot_amt = props.tot_amt;
  }

  public get PageDescription(): string {
    return this.page_no_desc;
  }

  public get RemainingPages(): number {
    return this.remaining_page;
  }

  public get TotalAmount(): string {
    return this.tot_amt;
  }
}
