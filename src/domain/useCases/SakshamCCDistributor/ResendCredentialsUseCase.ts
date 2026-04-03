import {CCDistMappingRepository} from '../../../infrastructure/repositories/SakshamCCDistributor/CCDistMappingRepository';
import {ICCDistMappingResendCredentialsParams} from '../../repositories/ICCDistMappingRepository';

export class ResendCredentialsUseCase {
  private readonly ccdistMappingRepository: CCDistMappingRepository;

  constructor(ccdistMappingRepository: CCDistMappingRepository) {
    this.ccdistMappingRepository = ccdistMappingRepository;
  }

  async execute(params: ICCDistMappingResendCredentialsParams): Promise<any> {
    return this.ccdistMappingRepository.ResendCredentials(params);
  }
}
