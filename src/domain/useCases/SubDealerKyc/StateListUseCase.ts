import {ISubDealerKycRepository} from '../../repositories/ISubDealerKycRepository';

export class StateListUseCase {
  private readonly subDealerKycRepository: ISubDealerKycRepository;

  constructor(subDealerKycRepository: ISubDealerKycRepository) {
    this.subDealerKycRepository = subDealerKycRepository;
  }

  async execute(): Promise<any> {
    return await this.subDealerKycRepository.getStateList();
  }
}
