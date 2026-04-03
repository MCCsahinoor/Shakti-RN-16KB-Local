import {AMCRepository} from '../../../infrastructure/repositories/AMC/AMCRepositorty';
import {IUpdateDealerAMCConfirmationParams} from '../../repositories/IAMCRepository';

export class DealerAMCConfirmationUseCase {
  constructor(private readonly amcRepository: AMCRepository) {}

  async execute(params: IUpdateDealerAMCConfirmationParams): Promise<any> {
    return this.amcRepository.UpdateDealerAMCConfirmation(params);
  }
}
