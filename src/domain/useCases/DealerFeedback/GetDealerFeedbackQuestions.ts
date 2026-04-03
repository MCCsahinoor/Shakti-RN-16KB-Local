import {DealerFeedbackSection} from '../../entities/DealerFeedback/DealerFeedbackSection';
import {IDealerFeedbackRepository} from '../../repositories/IDealerFeedbackRepository';

export class GetDealerFeedbackQuestionsUseCase {
  constructor(private repo: IDealerFeedbackRepository) {}

  async execute(): Promise<DealerFeedbackSection[]> {
    return this.repo.getFeedbackQuestions();
  }
}

