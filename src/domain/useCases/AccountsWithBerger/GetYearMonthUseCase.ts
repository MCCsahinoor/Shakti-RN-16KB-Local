import {IClosingConfirmationRepository} from '../../repositories/IClosingConfirmationRepository';

export class GetYearMonthUseCase {
  private readonly closingConfirmationRepository: IClosingConfirmationRepository;

  constructor(closingConfirmationRepository: IClosingConfirmationRepository) {
    this.closingConfirmationRepository = closingConfirmationRepository;
  }

  async execute(): Promise<any> {
    return this.closingConfirmationRepository.getYearMonth();
  }
}
