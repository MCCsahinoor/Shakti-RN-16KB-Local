import {
  ICCDistMappingInsertUpdateParams,
  ICCDistMappingRepository,
} from '../../repositories/ICCDistMappingRepository';

export class MappingInsertUpdateUseCase {
  private readonly repository: ICCDistMappingRepository;

  constructor(repository: ICCDistMappingRepository) {
    this.repository = repository;
  }

  async execute(params: ICCDistMappingInsertUpdateParams): Promise<any> {
    return this.repository.MappingInsertUpdate(params);
  }
}
