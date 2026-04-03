import {
  IPendingCNListVr1Params,
  IValueTokenCNRepository,
} from '../../repositories/IValueTokenCNRepository';

export class PendingCNListVr1UseCase {
  private readonly valueTokenCNRepository: IValueTokenCNRepository;

  constructor(valueTokenCNRepository: IValueTokenCNRepository) {
    this.valueTokenCNRepository = valueTokenCNRepository;
  }

  async execute(params: IPendingCNListVr1Params): Promise<any> {
    return this.valueTokenCNRepository.PendingCNListVr1(params);
  }
}
