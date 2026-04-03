export interface ISalesTeamDetailsResponse {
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
  doc_id?: string;
  doc_desc?: string;
  lov_value_seq: string;
  std_doc_unique_no?: string;
  doc_path?: string;
  web_path?: string;
  lov_code?: string;
  lov_value?: string;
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

export interface final_Submission_Response {
  UserValid: UserValid;
  NoOfRecord: number;
  UsedToken: number;
  Ds: null;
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
