import {
  ICCDistMappingGetDetailParams,
  ICCDistMappingRepository,
} from '../../repositories/ICCDistMappingRepository';

export class MappingGetDetailUseCase {
  private readonly repository: ICCDistMappingRepository;

  constructor(repository: ICCDistMappingRepository) {
    this.repository = repository;
  }

  async execute(params: ICCDistMappingGetDetailParams): Promise<any> {
    return this.repository.MappingGetDetail(params);
  }
}
