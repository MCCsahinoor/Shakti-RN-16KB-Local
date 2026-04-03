import {IDealerFeedbackRepository, InsertDealerFeedbackResult} from '../../repositories/IDealerFeedbackRepository';
import {
  InsertDealerFeedbackRequest,
} from '../../../infrastructure/repositories/DealerFeedback/DealerFeedbackRepository.interface';

export class InsertDealerFeedbackUseCase {
  constructor(private repo: IDealerFeedbackRepository) {}

  async execute(payload: InsertDealerFeedbackRequest): Promise<InsertDealerFeedbackResult> {
    return this.repo.insertDealerFeedback(payload);
  }
}

