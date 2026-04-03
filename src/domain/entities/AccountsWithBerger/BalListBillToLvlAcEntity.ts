export class AccountsEntity {
  RTLR_CODE: string;
  dlr_bill_to: string;
  RTLR_NAME: string;
  SEQ: string;
  dlr_depot_code: string;
  OPEN_AMT: string;
  AMT: string;
  DR: string;
  CR: string;
  confirmed_yn: string;
  cc_accept_yn: string;
  cc_reason: string;
  total_bill_to: number;
  total_cc_bill_to: number;
  listBal: any;
  // UI State properties
  declineReason?: string;
  acceptChecked?: boolean;
  declineChecked?: boolean;

  constructor(data: any) {
    this.RTLR_CODE = data.RTLR_CODE;
    this.dlr_bill_to = data.dlr_bill_to;
    this.RTLR_NAME = data.RTLR_NAME;
    this.SEQ = data.SEQ;
    this.dlr_depot_code = data.dlr_depot_code;
    this.OPEN_AMT = data.OPEN_AMT;
    this.AMT = data.AMT;
    this.DR = data.DR;
    this.CR = data.CR;
    this.confirmed_yn = data.confirmed_yn;
    this.cc_accept_yn = data.cc_accept_yn;
    this.cc_reason = data.cc_reason;
    this.total_bill_to = data.total_bill_to;
    this.total_cc_bill_to = data.total_cc_bill_to;
    this.listBal = data.listBal;
    this.declineReason = data.declineReason;
    this.acceptChecked = data.acceptChecked;
    this.declineChecked = data.declineChecked;
  }
}
