import {IInsertClosingConfirmationParams} from '../../repositories/IClosingConfirmationRepository';
import {IClosingConfirmationRepository} from '../../repositories/IClosingConfirmationRepository';

export class InsertClosingConfirmationUseCase {
  private readonly closingConfirmationRepository: IClosingConfirmationRepository;

  constructor(closingConfirmationRepository: IClosingConfirmationRepository) {
    this.closingConfirmationRepository = closingConfirmationRepository;
  }

  async execute(params: IInsertClosingConfirmationParams): Promise<any> {
    return this.closingConfirmationRepository.insertClosingConfirmation(params);
  }
}
