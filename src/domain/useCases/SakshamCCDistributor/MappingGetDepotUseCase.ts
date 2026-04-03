import {
  ICCDistMappingGetDepotParams,
  ICCDistMappingRepository,
} from '../../repositories/ICCDistMappingRepository';

export class MappingGetDepotUseCase {
  private readonly repository: ICCDistMappingRepository;

  constructor(repository: ICCDistMappingRepository) {
    this.repository = repository;
  }

  async execute(params: ICCDistMappingGetDepotParams): Promise<any> {
    return this.repository.MappingGetDepot(params);
  }
}
