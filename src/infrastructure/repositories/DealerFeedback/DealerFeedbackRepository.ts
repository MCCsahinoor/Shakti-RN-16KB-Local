import {
  DealerFeedbackSection,
} from '../../../domain/entities/DealerFeedback/DealerFeedbackSection';
import {DealerFeedbackAnswerLov} from '../../../domain/entities/DealerFeedback/DealerFeedbackAnswerLov';
import {DealerFeedbackList} from '../../../domain/entities/DealerFeedback/DealerFeedbackList';
import {IDealerFeedbackRepository, InsertDealerFeedbackResult, DealerFeedbackDetailsRequest, DealerFeedbackDetailsResult} from '../../../domain/repositories/IDealerFeedbackRepository';
import {DealerFeedbackDetailSectionEntity} from '../../../domain/entities/DealerFeedback/DealerFeedbackDetailSection';
import {DealerFeedbackEligibility} from '../../../domain/entities/DealerFeedback/DealerFeedbackEligibility';
import {PrivateHTTP} from '../../adopter/http/PrivateHttp';
import {
  DealerFeedbackSectionResponse,
  DealerFeedbackAnswerLovApiResponse,
  DealerFeedbackTable,
  InsertDealerFeedbackRequest,
  InsertDealerFeedbackResponse,
  DealerFeedbackListApiResponse,
  DealerFeedbackDetailApiResponse,
  DealerFeedbackDetailSection,
  CheckFeedbackMonthsGapRequest,
  CheckFeedbackMonthsGapResponse,
} from './DealerFeedbackRepository.interface';
import {ALL_ENDPOINTS} from '../../adopter/Endpoints/endpoint';

export class DealerFeedbackRepository implements IDealerFeedbackRepository {
  private readonly http: PrivateHTTP;

  constructor() {
    this.http = new PrivateHTTP({allowHeaders: true});
  }

  async getFeedbackQuestions(): Promise<DealerFeedbackSection[]> {
    try {
      const response = await this.http.post<DealerFeedbackTable[]>(
        ALL_ENDPOINTS.DealerFeedbackGetQuestions,
        {},
      );
      const data = Array.isArray(response?.data) ? response.data : [];
      const table = data.find((t: any) => t.Key === 'Table0');
      const rows = (table?.Value as DealerFeedbackSectionResponse[]) || [];
      return rows.map(item => new DealerFeedbackSection(item));
    } catch (err) {
      return [];
    }
  }

  async getFeedbackAnswerLov(): Promise<DealerFeedbackAnswerLov[]> {
    try {
      const response = await this.http.post<DealerFeedbackAnswerLovApiResponse>(
        ALL_ENDPOINTS.DealerFeedbackGetAnswerLov,
        {},
      );
      const list = response?.data?.Ds || [];
      return list.map(item => new DealerFeedbackAnswerLov(item));
    } catch (err) {
      return [];
    }
  }

  async insertDealerFeedback(
    payload: InsertDealerFeedbackRequest,
  ): Promise<InsertDealerFeedbackResult> {
    try {
      const response = await this.http.post<InsertDealerFeedbackResponse>(
        ALL_ENDPOINTS.DealerFeedbackInsertFeedback,
        payload,
      );
      const data = response?.data;
      return {
        msg: data?.Msg?.en ?? '',
        noOfRecord: data?.NoOfRecord ?? 0,
        userValidYN: data?.UserValid?.ValidUserYN ?? '',
      };
    } catch (err) {
      return {};
    }
  }

  async getFeedbackList(): Promise<DealerFeedbackList[]> {
    try {
      const response = await this.http.post<DealerFeedbackListApiResponse>(
        ALL_ENDPOINTS.DealerFeedbackGetList,
        {},
      );
      const list = response?.data?.Ds || [];
      return list.map(item => new DealerFeedbackList(item));
    } catch (err) {
      return [];
    }
  }

  async getFeedbackDetails(payload: DealerFeedbackDetailsRequest): Promise<DealerFeedbackDetailsResult> {
    try {
      const response = await this.http.post<DealerFeedbackDetailApiResponse>(
        ALL_ENDPOINTS.DealerFeedbackGetDetails,
        {hdr_id: String(payload?.hdr_id)},
      );

      const tables = (response as any)?.data || [];
      let detailSectionsRaw: DealerFeedbackDetailSection[] = [];

      if (Array.isArray(tables) && tables.length) {
        const table0 = tables.find((t: any) => t.Key === 'Table0');
        detailSectionsRaw = (table0?.Value as DealerFeedbackDetailSection[]) || [];
      }

      const sectionDetails = (detailSectionsRaw as any[]).map(
        raw => new DealerFeedbackDetailSectionEntity(raw),
      );

      const sections = sectionDetails.map(sec => sec.Section);
      const answers = sectionDetails.reduce((acc, entity) => {
        return {...acc, ...entity.AnswersMap};
      }, {} as Record<string | number, string>);

      return {sections, answers};
    } catch (err) {
      return {sections: [], answers: {}};
    }
  }

  async checkFeedbackMonthsGap(payload: CheckFeedbackMonthsGapRequest): Promise<DealerFeedbackEligibility> {
    try {
      const response = await this.http.post<CheckFeedbackMonthsGapResponse>(
        ALL_ENDPOINTS.DealerFeedbackCheckMonthsGap,
        payload,
      );
      const tables = (response?.data?.Ds || []) as any[];
      if (Array.isArray(tables) && tables.length) {
        const table0 = tables.find((t: any) => t.Key === 'Table0');
        const valueObj = table0?.Value || {};
        return new DealerFeedbackEligibility(valueObj);
      }
      return new DealerFeedbackEligibility({feedback_allowed: 'N'});
    } catch (err) {
      return new DealerFeedbackEligibility({feedback_allowed: 'N'});
    }
  }

  
}

