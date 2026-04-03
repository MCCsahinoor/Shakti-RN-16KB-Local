import {DealerFeedbackSection} from '../entities/DealerFeedback/DealerFeedbackSection';
import {DealerFeedbackAnswerLov} from '../entities/DealerFeedback/DealerFeedbackAnswerLov';
import {DealerFeedbackList} from '../entities/DealerFeedback/DealerFeedbackList';
import {
  InsertDealerFeedbackRequest,
} from '../../infrastructure/repositories/DealerFeedback/DealerFeedbackRepository.interface';
import {CheckFeedbackMonthsGapRequest} from '../../infrastructure/repositories/DealerFeedback/DealerFeedbackRepository.interface';
import {DealerFeedbackEligibility} from '../entities/DealerFeedback/DealerFeedbackEligibility';

export interface DealerFeedbackDetailsRequest {
  hdr_id: string | number;
}

export interface IDealerFeedbackRepository {
  getFeedbackQuestions(): Promise<DealerFeedbackSection[]>;
  getFeedbackAnswerLov(): Promise<DealerFeedbackAnswerLov[]>;
  insertDealerFeedback(payload: InsertDealerFeedbackRequest): Promise<InsertDealerFeedbackResult>;
  getFeedbackList(): Promise<DealerFeedbackList[]>;
  getFeedbackDetails(payload: DealerFeedbackDetailsRequest): Promise<DealerFeedbackDetailsResult>;
  checkFeedbackMonthsGap(payload: CheckFeedbackMonthsGapRequest): Promise<DealerFeedbackEligibility>;
}

export interface InsertDealerFeedbackResult {
  msg?: string;
  noOfRecord?: number;
  userValidYN?: string;
}

export interface DealerFeedbackDetailsResult {
  sections: DealerFeedbackSection[];
  answers: Record<string | number, string>;
}

export interface CheckFeedbackAllowedResult {
  feedback_allowed: string;
}