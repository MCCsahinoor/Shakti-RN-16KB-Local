import {
  IValueTokenCNParams,
  IValueTokenCNRepository,
} from '../../repositories/IValueTokenCNRepository';

export class CNListVr1UseCase {
  constructor(
    private readonly valueTokenCNRepository: IValueTokenCNRepository,
  ) {
    this.valueTokenCNRepository = valueTokenCNRepository;
  }

  async execute(params: IValueTokenCNParams): Promise<any> {
    return await this.valueTokenCNRepository.CNListVr1(params);
  }
}
