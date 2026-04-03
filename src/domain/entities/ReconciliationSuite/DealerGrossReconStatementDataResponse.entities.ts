export interface IDealerGrossReconStatementItem {
  gross_invoice_value_1: string;
  gross_invoice_value_2: number;
  gross_credit_note_value: string;
  gross_per_cn_issued_1: string;
  gross_per_cn_issued_2: number;
  from_date: string;
  dealer_code: string;
  dealer_name: string;
  bill_to: string;
  on_bill_distributor_discount: string;
  on_bill_rebate: string;
  on_bill_pd: string;
  on_bill_foc: string;
  on_bill_pca: string;
  on_bill_sub_total: string;
  after_billing_cn_40: string;
  after_billing_cn_42: string;
  after_billing_cn_52: string;
  after_billing_cn_59: string;
  after_billing_ho_schemes: string;
  after_billing_loyalty_cn: string;
  after_billing_cn1a: string;
  after_billing_gift_cn_194r: string;
  after_billing_foc_order: string;
  after_billing_gc_value: string;
  after_billing_sub_total: string;
  on_painters_cn21: string;
  on_painters_painter_dbt_token: string;
  on_painters_painter_dbt_sell_out: string;
  on_painters_painter_shop_meet: string;
  on_painters_painter_itrain: string;
  on_painters_wholesaler: number;
  on_painters_sub_total: string;
  expense_grand_total: string;
  expense_as_per_of_dpl: string;
  expense_as_per_of_vbt: string;
  secondary_expense_grand_total: string;
  secondary_expense_as_per_of_dpl: string;
  secondary_expense_as_per_of_vbt: string;
}

export class DealerGrossReconStatementItem {
  public readonly gross_invoice_value_1: string;
  public readonly gross_invoice_value_2: number;
  public readonly gross_credit_note_value: string;
  public readonly gross_per_cn_issued_1: string;
  public readonly gross_per_cn_issued_2: number;
  public readonly from_date: string;
  public readonly dealer_code: string;
  public readonly dealer_name: string;
  public readonly bill_to: string;
  public readonly on_bill_distributor_discount: string;
  public readonly on_bill_rebate: string;
  public readonly on_bill_pd: string;
  public readonly on_bill_foc: string;
  public readonly on_bill_pca: string;
  public readonly on_bill_sub_total: string;
  public readonly after_billing_cn_40: string;
  public readonly after_billing_cn_42: string;
  public readonly after_billing_cn_52: string;
  public readonly after_billing_cn_59: string;
  public readonly after_billing_ho_schemes: string;
  public readonly after_billing_loyalty_cn: string;
  public readonly after_billing_cn1a: string;
  public readonly after_billing_gift_cn_194r: string;
  public readonly after_billing_foc_order: string;
  public readonly after_billing_gc_value: string;
  public readonly after_billing_sub_total: string;
  public readonly on_painters_cn21: string;
  public readonly on_painters_painter_dbt_token: string;
  public readonly on_painters_painter_dbt_sell_out: string;
  public readonly on_painters_painter_shop_meet: string;
  public readonly on_painters_painter_itrain: string;
  public readonly on_painters_wholesaler: number;
  public readonly on_painters_sub_total: string;
  public readonly expense_grand_total: string;
  public readonly expense_as_per_of_dpl: string;
  public readonly expense_as_per_of_vbt: string;
  public readonly secondary_expense_grand_total: string;
  public readonly secondary_expense_as_per_of_dpl: string;
  public readonly secondary_expense_as_per_of_vbt: string;

  constructor(props: IDealerGrossReconStatementItem) {
    this.gross_invoice_value_1 = props.gross_invoice_value_1 || '';
    this.gross_invoice_value_2 = props.gross_invoice_value_2 || 0;
    this.gross_credit_note_value = props.gross_credit_note_value || '';
    this.gross_per_cn_issued_1 = props.gross_per_cn_issued_1 || '';
    this.gross_per_cn_issued_2 = props.gross_per_cn_issued_2 || 0;
    this.from_date = props.from_date || '';
    this.dealer_code = props.dealer_code || '';
    this.dealer_name = props.dealer_name || '';
    this.bill_to = props.bill_to || '';
    this.on_bill_distributor_discount =
      props.on_bill_distributor_discount || '';
    this.on_bill_rebate = props.on_bill_rebate || '';
    this.on_bill_pd = props.on_bill_pd || '';
    this.on_bill_foc = props.on_bill_foc || '';
    this.on_bill_pca = props.on_bill_pca || '';
    this.on_bill_sub_total = props.on_bill_sub_total || '';
    this.after_billing_cn_40 = props.after_billing_cn_40 || '';
    this.after_billing_cn_42 = props.after_billing_cn_42 || '';
    this.after_billing_cn_52 = props.after_billing_cn_52 || '';
    this.after_billing_cn_59 = props.after_billing_cn_59 || '';
    this.after_billing_ho_schemes = props.after_billing_ho_schemes || '';
    this.after_billing_loyalty_cn = props.after_billing_loyalty_cn || '';
    this.after_billing_cn1a = props.after_billing_cn1a || '';
    this.after_billing_gift_cn_194r = props.after_billing_gift_cn_194r || '';
    this.after_billing_foc_order = props.after_billing_foc_order || '';
    this.after_billing_gc_value = props.after_billing_gc_value || '';
    this.after_billing_sub_total = props.after_billing_sub_total || '';
    this.on_painters_cn21 = props.on_painters_cn21 || '';
    this.on_painters_painter_dbt_token =
      props.on_painters_painter_dbt_token || '';
    this.on_painters_painter_dbt_sell_out =
      props.on_painters_painter_dbt_sell_out || '';
    this.on_painters_painter_shop_meet =
      props.on_painters_painter_shop_meet || '';
    this.on_painters_painter_itrain = props.on_painters_painter_itrain || '';
    this.on_painters_wholesaler = props.on_painters_wholesaler || 0;
    this.on_painters_sub_total = props.on_painters_sub_total || '';
    this.expense_grand_total = props.expense_grand_total || '';
    this.expense_as_per_of_dpl = props.expense_as_per_of_dpl || '';
    this.expense_as_per_of_vbt = props.expense_as_per_of_vbt || '';
    this.secondary_expense_grand_total =
      props.secondary_expense_grand_total || '';
    this.secondary_expense_as_per_of_dpl =
      props.secondary_expense_as_per_of_dpl || '';
    this.secondary_expense_as_per_of_vbt =
      props.secondary_expense_as_per_of_vbt || '';
  }
}

export class DealerGrossReconStatementDataResponse {
  private readonly statements: DealerGrossReconStatementItem[];

  constructor(data: any[]) {
    this.statements = Array.isArray(data)
      ? data.map((item: any) => new DealerGrossReconStatementItem(item))
      : [];
  }

  public get Statements(): DealerGrossReconStatementItem[] {
    return this.statements;
  }
}
