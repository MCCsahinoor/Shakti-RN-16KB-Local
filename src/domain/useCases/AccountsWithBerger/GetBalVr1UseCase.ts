import {
  IClosingConfirmationRepository,
  IGetBalVr1Params,
} from '../../repositories/IClosingConfirmationRepository';

export class GetBalVr1UseCase {
  private readonly closingConfirmationRepository: IClosingConfirmationRepository;

  constructor(closingConfirmationRepository: IClosingConfirmationRepository) {
    this.closingConfirmationRepository = closingConfirmationRepository;
  }

  async execute(params: IGetBalVr1Params): Promise<any> {
    return this.closingConfirmationRepository.getBalVr1(params);
  }
}
