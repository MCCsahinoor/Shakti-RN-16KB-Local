export interface ICreditNoteListApiResponse {
  UserValid: {
    ValidUserYN: string;
  };
  NoOfRecord: number;
  UsedToken: number;
  Ds: Array<{
    Key: string;
    Value: ICreditNoteItem[] | ICreditNotePageignation[];
  }>;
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

interface ICreditNoteItem {
  amount_due_original: number;
  trx_class: string;
  trx_number: string;
  trx_dt: string;
  trx_desc1: string;
  trx_desc2: string;
  trx_type_name: string;
  trx_dlr: string;
  trx_inv_id: string;
  trx_vol_ltr: string;
  trx_vol_kg: string;
  trx_bill_to: string;
  despatch_status: string;
  despatch_number: string;
  despatch_date: string;
  sls_trx_ind: string;
  IsApp: string;
  TRX_NO: string;
  TRX_DATE: string;
  ORA_ORD_NO: string;
  ORA_ORD_DT: string;
  pushed_date: string;
  booked_date: string;
  order_placed_date: string;
  cancelled_date: string;
  mood_cancelled_flag: string;
  ORD_ID: string;
}

interface ICreditNotePageignation {
  page_no_desc: string;
  remaining_page: number;
  tot_amt: string;
  tot_ltr: string;
  tot_kg: string;
}

export interface RetailerListResponse {
  UserValid: {
    ValidUserYN: string;
  };
  NoOfRecord: number;
  UsedToken: number;
  Ds: {
    Key: string;
    Value: IRetailerTypeItem[];
  }[];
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

export interface IRetailerTypeItem {
  RTLR_CODE: string;
  RTLR_NAME: string;
  SEQ: number;
  DEPOT_CODE: string;
  listDashboardRetailerModel: any | null;
}
