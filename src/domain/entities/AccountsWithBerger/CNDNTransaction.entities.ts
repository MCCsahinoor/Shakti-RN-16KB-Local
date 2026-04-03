export interface ICNDNTransaction {
  trx_bill_to: string;
  trx_class: string;
  trx_number: string;
  trx_date: string;
  trx_amount: string;
  trx_type: string;
  trx_desc1: string;
  trx_desc2: string;
  trx_desc3: string;
  scheme_cn_desc: string;
}

export class CNDNTransaction {
  private readonly trx_bill_to: string;
  private readonly trx_class: string;
  private readonly trx_number: string;
  private readonly trx_date: string;
  private readonly trx_amount: string;
  private readonly trx_type: string;
  private readonly trx_desc1: string;
  private readonly trx_desc2: string;
  private readonly trx_desc3: string;
  private readonly scheme_cn_desc: string;

  constructor(props: ICNDNTransaction) {
    this.trx_bill_to = props.trx_bill_to;
    this.trx_class = props.trx_class;
    this.trx_number = props.trx_number;
    this.trx_date = props.trx_date;
    this.trx_amount = props.trx_amount;
    this.trx_type = props.trx_type;
    this.trx_desc1 = props.trx_desc1;
    this.trx_desc2 = props.trx_desc2;
    this.trx_desc3 = props.trx_desc3;
    this.scheme_cn_desc = props.scheme_cn_desc;
  }

  public get BillTo(): string {
    return this.trx_bill_to;
  }

  public get Class(): string {
    return this.trx_class;
  }

  public get Number(): string {
    return this.trx_number;
  }

  public get Date(): string {
    return this.trx_date;
  }

  public get Amount(): string {
    return this.trx_amount;
  }

  public get Type(): string {
    return this.trx_type;
  }

  public get Description1(): string {
    return this.trx_desc1;
  }

  public get Description2(): string {
    return this.trx_desc2;
  }

  public get Description3(): string {
    return this.trx_desc3;
  }

  public get SchemeDescription(): string {
    return this.scheme_cn_desc;
  }
}
