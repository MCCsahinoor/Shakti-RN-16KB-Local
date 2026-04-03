import {CCDistMappingRepository} from '../../../infrastructure/repositories/SakshamCCDistributor/CCDistMappingRepository';
import {ICCDistMappingAppAccessUpdateParams} from '../../repositories/ICCDistMappingRepository';

export class AppAccessUpdateUseCase {
  private readonly ccdistMappingRepository: CCDistMappingRepository;

  constructor(ccdistMappingRepository: CCDistMappingRepository) {
    this.ccdistMappingRepository = ccdistMappingRepository;
  }

  async execute(params: ICCDistMappingAppAccessUpdateParams): Promise<any> {
    return this.ccdistMappingRepository.AppAccessUpdate(params);
  }
}
