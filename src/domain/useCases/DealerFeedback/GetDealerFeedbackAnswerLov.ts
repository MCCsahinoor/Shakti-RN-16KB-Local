import {DealerFeedbackAnswerLov} from '../../entities/DealerFeedback/DealerFeedbackAnswerLov';
import {IDealerFeedbackRepository} from '../../repositories/IDealerFeedbackRepository';

export class GetDealerFeedbackAnswerLovUseCase {
  constructor(private repo: IDealerFeedbackRepository) {}

  async execute(): Promise<DealerFeedbackAnswerLov[]> {
    return this.repo.getFeedbackAnswerLov();
  }
}

