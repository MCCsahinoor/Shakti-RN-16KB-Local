export interface IPendingPaymentListData {
  Date: string;
  Amt: number;
}

export class PendingPaymentList {
  date: string;
  amount: string;
  constructor(props: IPendingPaymentListData) {
    this.date = props.Date;
    this.amount = props.Amt.toFixed(2);
  }

  public get Amount() {
    return this.amount;
  }
  public get Date() {
    return this.date;
  }
}
