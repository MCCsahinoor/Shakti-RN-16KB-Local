export interface ITransactionSummary {
  invoice_amt: number;
  credit_note_scheme_amt: number;
  credit_note_other_amt: number;
  debit_note_amt: number;
  payment_amt: number;
  cheque_bounce_amt: number;
}

export class TransactionAmountsSummary {
  private invoiceAmount: string;
  private creditNoteSchemeAmount: string;
  private creditNoteOtherAmount: string;
  private debitNoteAmount: string;
  private paymentAmount: string;
  private chequeBounceAmount: string;

  constructor(props: ITransactionSummary) {
    this.invoiceAmount = props.invoice_amt.toFixed(2);
    this.creditNoteSchemeAmount = props.credit_note_scheme_amt.toFixed(2);
    this.creditNoteOtherAmount = props.credit_note_other_amt.toFixed(2);
    this.debitNoteAmount = props.debit_note_amt.toFixed(2);
    this.paymentAmount = props.payment_amt.toFixed(2);
    this.chequeBounceAmount = props.cheque_bounce_amt.toFixed(2);
  }

  public get InvoiceAmount(): string {
    return this.invoiceAmount;
  }

  public get CreditNoteSchemeAmount(): string {
    return this.creditNoteSchemeAmount;
  }

  public get CreditNoteOtherAmount(): string {
    return this.creditNoteOtherAmount;
  }

  public get DebitNoteAmount(): string {
    return this.debitNoteAmount;
  }

  public get PaymentAmount(): string {
    return this.paymentAmount;
  }

  public get ChequeBounceAmount(): string {
    return this.chequeBounceAmount;
  }
}
