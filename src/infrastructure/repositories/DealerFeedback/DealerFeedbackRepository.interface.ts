import {FeedbackQuestionProps} from '../../../domain/entities/DealerFeedback/FeedbackQuestion';
import {DealerFeedbackListProps} from '../../../domain/entities/DealerFeedback/DealerFeedbackList';

export interface DealerFeedbackQuestionResponse {
  ques_id: number;
  ques_desc: string;
  ques_type: FeedbackQuestionProps['ques_type'];
}

export interface DealerFeedbackSectionResponse {
  sec_id: number;
  sec_desc: string;
  sec_ques: DealerFeedbackQuestionResponse[];
}

export interface DealerFeedbackTable {
  Key: string;
  Value: DealerFeedbackSectionResponse[];
}


export interface DealerFeedbackAnswerLovItem {
  lov_type: string;
  lov_code: string;
  lov_value: string;
  lov_shrt_desc: string;
  lov_value_seq: number;
  lov_field1_value?: string;
  lov_field2_value?: string;
  lov_field3_value?: string;
  created_user?: string;
  created_date?: string;
  modified_user?: string;
  modified_date?: string;
  deleted_user?: string;
  deleted_date?: string;
  active?: string;
  lovList?: any;
}

export interface DealerFeedbackAnswerLovApiResponse {
  UserValid?: {ValidUserYN?: string};
  NoOfRecord?: number;
  UsedToken?: number;
  Ds?: DealerFeedbackAnswerLovItem[];
  Msg?: Record<string, string>;
  ObjStr?: string;
  Extra_string?: string;
  CorrectionFlag?: string;
  MismatchReason?: string;
  SfTokenType?: string;
  PainterCode?: string;
  PainterMobileNo?: string;
  PainterName?: string;
  CreatedTimestamp?: string;
  DealerName?: string;
}

export interface InsertDealerFeedbackAnswer {
  ques_id: number | string;
  ans: string;
}

export interface InsertDealerFeedbackRequest {
  depot_code: string;
  dealer_code: string;
  other_feedback?: string;
  answers: InsertDealerFeedbackAnswer[];
}

export interface InsertDealerFeedbackResponse {
  UserValid?: {ValidUserYN?: string};
  NoOfRecord?: number;
  UsedToken?: number;
  Ds?: any;
  Msg?: Record<string, string>;
  ObjStr?: string;
  Extra_string?: string;
  CorrectionFlag?: string;
  MismatchReason?: string;
  SfTokenType?: string;
  PainterCode?: string;
  PainterMobileNo?: string;
  PainterName?: string;
  CreatedTimestamp?: string;
  DealerName?: string;
}

export interface DealerFeedbackListApiResponse {
  UserValid?: {ValidUserYN?: string};
  NoOfRecord?: number;
  UsedToken?: number;
  Ds?: DealerFeedbackListProps[];
  Msg?: Record<string, string>;
}

export type DealerFeedbackDetailAnswer = {
  ques_id: number;
  ques_desc: string;
  ques_type: string;
  answer: string;
};

export type DealerFeedbackDetailSection = {
  sec_id: number;
  sec_desc: string;
  answers: DealerFeedbackDetailAnswer[];
};

export interface DealerFeedbackDetailApiResponse {
  UserValid?: {ValidUserYN?: string};
  NoOfRecord?: number;
  UsedToken?: number;
  Msg?: Record<string, string>;
  data?: {Key: string; Value: DealerFeedbackDetailSection[]}[];
 // Ds?: DealerFeedbackDetailSection[];
}

export interface CheckFeedbackMonthsGapRequest {
  dealer_code: string;
}

export interface CheckFeedbackMonthsGapResponse {
  UserValid?: {ValidUserYN?: string};
  NoOfRecord?: number;
  UsedToken?: number;
  Ds?: {Key: string; Value: {feedback_allowed: string}}[];
  Msg?: Record<string, string>;
}


