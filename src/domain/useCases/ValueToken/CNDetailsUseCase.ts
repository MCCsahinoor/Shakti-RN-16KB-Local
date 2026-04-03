import {ICNDetailsParams} from '../../repositories/IValueTokenCNRepository';
import {ValueTokenCNRepository} from '../../../infrastructure/repositories/ValueToken/ValueTokenCNRepository';

export class CNDetailsUseCase {
  private readonly valueTokenCNRepository: ValueTokenCNRepository;

  constructor(valueTokenCNRepository: ValueTokenCNRepository) {
    this.valueTokenCNRepository = valueTokenCNRepository;
  }

  async execute(params: ICNDetailsParams): Promise<any> {
    return this.valueTokenCNRepository.CNDetails(params);
  }
}
