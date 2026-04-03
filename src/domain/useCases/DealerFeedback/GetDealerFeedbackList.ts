import {DealerFeedbackList} from '../../entities/DealerFeedback/DealerFeedbackList';
import {IDealerFeedbackRepository} from '../../repositories/IDealerFeedbackRepository';

export class GetDealerFeedbackListUseCase {
  constructor(private repo: IDealerFeedbackRepository) {}

  async execute(): Promise<DealerFeedbackList[]> {
    return this.repo.getFeedbackList();
  }
}
