export interface IClosingHistoryItem {
  RTLR_CODE: string;
  dlr_bill_to: string;
  RTLR_NAME: string;
  SEQ: string;
  dlr_depot_code: string;
  O_AMT: string;
  D_AMT: string;
  C_AMT: string;
  AMT: string;
  confirmed_yn: string;
  cc_accept_yn: string;
  cc_reason: string;
  account_or_bill_to: string;
  total_bill_to: number;
  total_cc_bill_to: number;
}

export class ClosingHistoryItem implements IClosingHistoryItem {
  RTLR_CODE: string;
  dlr_bill_to: string;
  RTLR_NAME: string;
  SEQ: string;
  dlr_depot_code: string;
  O_AMT: string;
  D_AMT: string;
  C_AMT: string;
  AMT: string;
  confirmed_yn: string;
  cc_accept_yn: string;
  cc_reason: string;
  account_or_bill_to: string;
  total_bill_to: number;
  total_cc_bill_to: number;

  constructor(data: any) {
    this.RTLR_CODE = data.RTLR_CODE;
    this.dlr_bill_to = data.dlr_bill_to;
    this.RTLR_NAME = data.RTLR_NAME;
    this.SEQ = data.SEQ;
    this.dlr_depot_code = data.dlr_depot_code;
    this.O_AMT = data.O_AMT;
    this.D_AMT = data.D_AMT;
    this.C_AMT = data.C_AMT;
    this.AMT = data.AMT;
    this.confirmed_yn = data.confirmed_yn;
    this.cc_accept_yn = data.cc_accept_yn;
    this.cc_reason = data.cc_reason;
    this.account_or_bill_to = data.account_or_bill_to;
    this.total_bill_to = data.total_bill_to;
    this.total_cc_bill_to = data.total_cc_bill_to;
  }
}

export interface IClosingHistorySummary {
  submitable_yn: string;
}

export class ClosingHistorySummary implements IClosingHistorySummary {
  submitable_yn: string;

  constructor(data: any) {
    this.submitable_yn = data.submitable_yn;
  }
}

export class ClosingHistoryResponse {
  private readonly items: ClosingHistoryItem[];
  private readonly summary: ClosingHistorySummary;

  constructor(ds: any[]) {
    this.items =
      ds
        .find(item => item.Key === 'Table0')
        ?.Value?.map((item: any) => new ClosingHistoryItem(item)) || [];
    this.summary = new ClosingHistorySummary(
      ds.find(item => item.Key === 'Table1')?.Value[0] || {submitable_yn: 'N'},
    );
  }

  public get Items(): ClosingHistoryItem[] {
    return this.items;
  }

  public get Summary(): ClosingHistorySummary {
    return this.summary;
  }
}
