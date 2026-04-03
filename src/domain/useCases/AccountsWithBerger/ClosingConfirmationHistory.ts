import {
  IClosingConfirmationRepository,
  IGetHistoryParams,
} from '../../repositories/IClosingConfirmationRepository';

export class ClosingConfirmationHistoryUseCase {
  private readonly closingConfirmationRepository: IClosingConfirmationRepository;

  constructor(closingConfirmationRepository: IClosingConfirmationRepository) {
    this.closingConfirmationRepository = closingConfirmationRepository;
  }

  async execute(params: IGetHistoryParams): Promise<any> {
    return this.closingConfirmationRepository.getHistory(params);
  }
}
