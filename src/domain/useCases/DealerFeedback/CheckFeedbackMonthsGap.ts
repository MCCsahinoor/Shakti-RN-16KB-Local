import {IDealerFeedbackRepository} from '../../repositories/IDealerFeedbackRepository';
import {CheckFeedbackMonthsGapRequest} from '../../../infrastructure/repositories/DealerFeedback/DealerFeedbackRepository.interface';
import {DealerFeedbackEligibility} from '../../entities/DealerFeedback/DealerFeedbackEligibility';

export class CheckFeedbackMonthsGapUseCase {
  constructor(private repo: IDealerFeedbackRepository) {}

  async execute(payload: CheckFeedbackMonthsGapRequest): Promise<DealerFeedbackEligibility> {
    return this.repo.checkFeedbackMonthsGap(payload);
  }
}
