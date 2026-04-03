import {AMCRepository} from '../../../infrastructure/repositories/AMC/AMCRepositorty';

export class FinYearUseCase {
  constructor(private readonly amcRepository: AMCRepository) {}

  async execute(): Promise<any> {
    return this.amcRepository.getFinYear();
  }
}
