export interface IDashboardSecondarySalesResponse {
  data: IDashboardSecondarySalesData;
}

export interface IDashboardSecondarySalesData {
  XpLeads: Leads;
  RetailProjectLeads: Leads;
  Painter: Painter;
  IDEA: Idea;
}

export interface Idea {
  Register_IDEA: string;
  Participant_IDEA: string;
  Value: string;
  Volume: string;
  This_Year_Growth: string;
  Last_Year_Growth: string;
}

export interface Painter {
  Register_Painter: string;
  Participant_Painter: string;
  KC: string;
  XC: string;
  AMP: string;
}

export interface Leads {
  Recieved_Brgr_Leads: string;
  Converted_Brgr_Leads: string;
  Job_Value_Brgr_Leads: string;
  Recieved_Other_Leads: string;
  Converted_Other_Leads: string;
  Job_Value_Other_Leads: string;
  TotalRecieved: string;
  TotalConverted: string;
  TotalJobValue: string;
}

export interface IEsambandhLoginTokenEntry {
  user_id: string;
  dealer_code: string;
  depot_code: string;
  brand_ids: string;
}

export interface IEsambandhLoginTokenEntryResponse {
  response_code: number;
  response_message: string;
  token: string;
}

// ------------------------- RETAILER LIST START ------------------------- //
export interface IRetailerListResponse {
  UserValid: UserValid;
  NoOfRecord: number;
  UsedToken: number;
  Ds: D[];
  Msg: Msg;
  ObjStr: string;
  Extra_string: string;
  CorrectionFlag: string;
  MismatchReason: string;
  SfTokenType: string;
  PainterCode: string;
  PainterMobileNo: string;
  PainterName: string;
  CreatedTimestamp: string;
  DealerName: string;
}
export interface D {
  Key: string;
  Value: Value[];
}
export interface Value {
  RTLR_CODE: string;
  RTLR_NAME: string;
  SEQ: number;
  DEPOT_CODE: string;
  listDashboardRetailerModel: any;
}
export interface Msg {
  en: string;
  hi: string;
  pa: string;
  bn: string;
  te: string;
  ml: string;
  ta: string;
  kn: string;
  mr: string;
  gu: string;
}
export interface UserValid {
  ValidUserYN: string;
}

// ------------------------- RETAILER LIST END ------------------------- //

// ------------------------- BILLING SESSION START ------------------------- //
export interface IBillingSessionResponse {
  UserValid: UserValid;
  NoOfRecord: number;
  UsedToken: number;
  Ds: D[];
  Msg: Msg;
  ObjStr: string;
  Extra_string: string;
  CorrectionFlag: string;
  MismatchReason: string;
  SfTokenType: string;
  PainterCode: string;
  PainterMobileNo: string;
  PainterName: string;
  CreatedTimestamp: string;
  DealerName: string;
}
// ------------------------- BILLING SESSION END ------------------------- //

// ------------------------- ACCOUNT STATUS START ------------------------- //
export interface IAccountStatusResponse {
  A_c_status: string;
  credit_limit: string;
  os: string;
  available_balance: string;
  cei: string;
  cheques_in_hand: string;
  vid_text: string;
}
// ------------------------- ACCOUNT STATUS END ------------------------- //

// ------------------------- PRIMARY SALES GRAPH START ------------------------- //
export interface IPrimarySalesGraphResponse {
  Key: string;
  Value: Value[];
}

export interface Value {
  TRX_DATE: string;
  TRX_VALUE: number;
  TRX_MONTH: string;
}

// ------------------------- PRIMARY SALES GRAPH END ------------------------- //

// ------------------------- SUB DLR ACCOUNT STATUS START ------------------------- //
export interface ISubDlrAccountStatusResponse {
  UserValid: UserValid;
  NoOfRecord: number;
  UsedToken: number;
  Ds: D[];
  Msg: Msg;
  ObjStr: string;
  Extra_string: string;
  CorrectionFlag: string;
  MismatchReason: string;
  SfTokenType: string;
  PainterCode: string;
  PainterMobileNo: string;
  PainterName: string;
  CreatedTimestamp: string;
  DealerName: string;
}

export interface D {
  Key: string;
  Value: Value[];
}

export interface Value {
  RTLR_CODE: string;
  RTLR_NAME: string;
  SEQ: number;
  dlr_depot_code: string;
  dvs_type: DvsType;
  dvs_subtype: DvsSubtype;
  dvs_cy: string;
  listChildACStatusModel: null;
}

export enum DvsSubtype {
  AccountLock = 'ACCOUNT LOCK',
  Balance = 'BALANCE',
  Limit = 'LIMIT',
  Total = 'TOTAL',
}

export enum DvsType {
  Credit = 'CREDIT',
  OS = 'OS',
}

export interface Msg {
  en: string;
  hi: string;
  pa: string;
  bn: string;
  te: string;
  ml: string;
  ta: string;
  kn: string;
  mr: string;
  gu: string;
}

export interface UserValid {
  ValidUserYN: string;
}

// ------------------------- SUB DLR ACCOUNT STATUS END ------------------------- //

// ------------------------- DASHBOARD SALES SUMMARY START ------------------------- //
export interface IDashboardSalesSummaryResponse {
  SalesViewList: SalesViewList[];
  salesViewChildCNTModel: SalesViewChildCNTModel;
}
export interface SalesViewChildCNTModel {
  ChildCNT: number;
  MinDateForSales: string;
}
export interface SalesViewList {
  type: string;
  SalesValueData: SalesVeData;
  SalesVoulmeData: SalesVeData;
}

export interface SalesVeData {
  last_year_value: number;
  current_year_value: number;
  growth_value: number;
}

// ------------------------- DASHBOARD SALES SUMMARY END ------------------------- //

// ------------------------- TOP FIVE TABLE DATA START ------------------------- //
export interface ITopFiveTableDataResponse {
  OrderThroughApp: OrderThroughApp[];
  Invoice: Invoice[];
  CreditNotes: CreditNote[];
  DebitNotes: DebitNote[];
  Payment: Payment[];
  ChequeBounces: ChequeBounce[];
}

export interface ChequeBounce {
  Date: string;
  CBNo: string;
  Description: string;
}

export interface CreditNote {
  Date: string;
  CNNo: string;
  Amount: number;
}

export interface DebitNote {
  Date: string;
  DNNo: string;
  Amount: number;
}

export interface Invoice {
  InvoiceDate: string;
  InvoiceNo: string;
  InvoiceValue: number;
}

export interface OrderThroughApp {
  OrderDate: string;
  OrderNo: string;
  OrderValue: number;
  Status: string;
}

export interface Payment {
  Date: string;
  PaymentNo: string;
  Amount: number;
  Description: string;
}

// ------------------------- TOP FIVE TABLE DATA END ------------------------- //

// ------------------------- ORDER THROUGH APP DETAILS START ------------------------- //
export interface IOrderThroughAppDetailsResponse {
  IsCancelled: string;
  Data: Datum[];
}

export interface Datum {
  Key: string;
  Value: string;
}

// ------------------------- ORDER THROUGH APP DETAILS END ------------------------- //

// ------------------------------ PAYMENT DUES START ------------------------------- //

export interface IPaymentDuesResponse {
  UserValid: {
    ValidUserYN: string;
  };
  NoOfRecord: number;
  UsedToken: number;
  Ds: {
    PendingPaymentList: {
      Date: string;
      Amt: number;
    }[];
  };
  Msg: {
    en: string;
    hi: string;
    pa: string;
    bn: string;
    te: string;
    ml: string;
    ta: string;
    kn: string;
    mr: string;
    gu: string;
  };
  ObjStr: string;
  Extra_string: string;
  CorrectionFlag: string;
  MismatchReason: string;
  SfTokenType: string;
  PainterCode: string;
  PainterMobileNo: string;
  PainterName: string;
  CreatedTimestamp: string;
  DealerName: string;
}

// ------------------------------ PAYMENT DUES END ------------------------------- //

// ------------------------------ Transaction Summary Start ------------------------------- //

export interface TransactionSummaryResponse {
  UserValid: UserValid;
  NoOfRecord: number;
  UsedToken: number;
  Ds: { [key: string]: D };
  Msg: Msg;
  ObjStr: string;
  Extra_string: string;
  CorrectionFlag: string;
  MismatchReason: string;
  SfTokenType: string;
  PainterCode: string;
  PainterMobileNo: string;
  PainterName: string;
  CreatedTimestamp: string;
  DealerName: string;
}

export interface D {
  invoice_amt: number;
  credit_note_scheme_amt: number;
  credit_note_other_amt: number;
  debit_note_amt: number;
  payment_amt: number;
  cheque_bounce_amt: number;
}

export interface Msg {
  en: string;
  hi: string;
  pa: string;
  bn: string;
  te: string;
  ml: string;
  ta: string;
  kn: string;
  mr: string;
  gu: string;
}

export interface UserValid {
  ValidUserYN: string;
}
// ------------------------------ Transaction Summary End ------------------------------- //

// ------------------------------ Applicable Dealer GST CN Start ------------------------------- //
export interface IApplicableDealerGstCnResponse {
  UserValid: UserValid;
  NoOfRecord: number;
  UsedToken: number;
  Ds: GstData[];
  Msg: Msg;
  ObjStr: string;
  Extra_string: string;
  CorrectionFlag: string;
  MismatchReason: string;
  SfTokenType: string;
  PainterCode: string;
  PainterMobileNo: string;
  PainterName: string;
  CreatedTimestamp: string;
  DealerName: string;
}

export interface GstData {
  Key: string;
  Value: GstDataValue[];
}

export interface GstDataValue {
  year?: number;
  month?: number;
  dealer_code?: string;
  gst_cn_yn?: string;
  current_mnth?: string;
  sh_id?: number;
  scheme_id?: string;
  scheme_name?: string;
  scheme_from_dt?: string;
  scheme_to_dt?: string;
  new_scheme?: string;
}
// ------------------------------ Applicable Dealer GST CN End ------------------------------- //


// ------------------------------ Dealer Acknowledgement Details Start ------------------------------- //

export interface IDealerAcknowledgementDetailsResponse {
  ack_id: number;
  ack_content: string;
  show_ack_yn: string;
  esam2_visible_yn: string;
  current_status: string;
  updated_by: string;
  updated_on: Date;
  esambandh_login_enable_date: Date;
  agreement_accept_msg: string;
}
// ------------------------------ Dealer Acknowledgement Details End ------------------------------- //
