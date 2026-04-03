export interface IBalVr1AccountData {
  RTLR_CODE: string;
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
  account_or_bill_to: string;
  total_bill_to: number;
  total_cc_bill_to: number;
  listBal: any;
  // UI State properties
  declineReason?: string;
  acceptChecked?: boolean;
  declineChecked?: boolean;
}

export class BalVr1AccountData implements IBalVr1AccountData {
  RTLR_CODE: string = '';
  RTLR_NAME: string = '';
  SEQ: string = '';
  dlr_depot_code: string = '';
  OPEN_AMT: string = '';
  AMT: string = '';
  DR: string = '';
  CR: string = '';
  confirmed_yn: string = '';
  cc_accept_yn: string = '';
  cc_reason: string = '';
  account_or_bill_to: string = '';
  total_bill_to: number = 0;
  total_cc_bill_to: number = 0;
  listBal: any = null;
  // UI State properties
  declineReason?: string;
  acceptChecked?: boolean;
  declineChecked?: boolean;

  constructor(data: Partial<IBalVr1AccountData>) {
    Object.assign(this, data);
  }

  public get isConfirmed(): boolean {
    return this.confirmed_yn === 'Y';
  }

  public get isCCAccepted(): boolean {
    return this.cc_accept_yn === 'Y';
  }

  public get openingAmount(): number {
    return parseFloat(this.OPEN_AMT) || 0;
  }

  public get currentAmount(): number {
    return parseFloat(this.AMT) || 0;
  }

  public get debitAmount(): number {
    return parseFloat(this.DR) || 0;
  }

  public get creditAmount(): number {
    return parseFloat(this.CR) || 0;
  }
}
