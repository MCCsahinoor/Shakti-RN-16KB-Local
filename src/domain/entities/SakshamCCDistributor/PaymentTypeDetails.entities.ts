export interface IPaymentTypeDetails {
  lov_code: string;
  lov_value: string;
  listRetailerOrderLovListModel: any | null;
  listRetailerOrderLovList1Model: any | null;
  listRetailerOrderLovList2Model: any | null;
  listRetailerOrderLovList3Model: any | null;
  listRetailerOrderLovList4Model: any | null;
  listRetailerOrderLovList5Model: any | null;
}

export class PaymentTypeDetails {
  private readonly lov_code: string;
  private readonly lov_value: string;
  private readonly listRetailerOrderLovListModel: any | null;
  private readonly listRetailerOrderLovList1Model: any | null;
  private readonly listRetailerOrderLovList2Model: any | null;
  private readonly listRetailerOrderLovList3Model: any | null;
  private readonly listRetailerOrderLovList4Model: any | null;
  private readonly listRetailerOrderLovList5Model: any | null;

  constructor(props: IPaymentTypeDetails) {
    this.lov_code = props.lov_code;
    this.lov_value = props.lov_value;
    this.listRetailerOrderLovListModel = props.listRetailerOrderLovListModel;
    this.listRetailerOrderLovList1Model = props.listRetailerOrderLovList1Model;
    this.listRetailerOrderLovList2Model = props.listRetailerOrderLovList2Model;
    this.listRetailerOrderLovList3Model = props.listRetailerOrderLovList3Model;
    this.listRetailerOrderLovList4Model = props.listRetailerOrderLovList4Model;
    this.listRetailerOrderLovList5Model = props.listRetailerOrderLovList5Model;
  }

  public get LovCode(): string {
    return this.lov_code;
  }

  public get LovValue(): string {
    return this.lov_value;
  }

  public get ListRetailerOrderLovListModel(): any | null {
    return this.listRetailerOrderLovListModel;
  }

  public get ListRetailerOrderLovList1Model(): any | null {
    return this.listRetailerOrderLovList1Model;
  }

  public get ListRetailerOrderLovList2Model(): any | null {
    return this.listRetailerOrderLovList2Model;
  }

  public get ListRetailerOrderLovList3Model(): any | null {
    return this.listRetailerOrderLovList3Model;
  }

  public get ListRetailerOrderLovList4Model(): any | null {
    return this.listRetailerOrderLovList4Model;
  }

  public get ListRetailerOrderLovList5Model(): any | null {
    return this.listRetailerOrderLovList5Model;
  }
}
