import {
  IDealerFeedbackRepository,
  DealerFeedbackDetailsRequest,
  DealerFeedbackDetailsResult,
} from '../../repositories/IDealerFeedbackRepository';

export class GetDealerFeedbackDetailsUseCase {
  constructor(private repo: IDealerFeedbackRepository) {}

  async execute(payload: DealerFeedbackDetailsRequest): Promise<DealerFeedbackDetailsResult> {
    return this.repo.getFeedbackDetails(payload);
  }
}
