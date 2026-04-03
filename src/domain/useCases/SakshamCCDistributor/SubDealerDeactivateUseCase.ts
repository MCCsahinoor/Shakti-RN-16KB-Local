import {CCDistMappingRepository} from '../../../infrastructure/repositories/SakshamCCDistributor/CCDistMappingRepository';
import {ICCDistMappingSubDealerDeactivateParams} from '../../repositories/ICCDistMappingRepository';

export class SubDealerDeactivateUseCase {
  private readonly ccdistMappingRepository: CCDistMappingRepository;

  constructor(ccdistMappingRepository: CCDistMappingRepository) {
    this.ccdistMappingRepository = ccdistMappingRepository;
  }

  async execute(params: ICCDistMappingSubDealerDeactivateParams): Promise<any> {
    return this.ccdistMappingRepository.SubDealerDeactivate(params);
  }
}
