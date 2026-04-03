import {IMappingGetListParams} from '../../repositories/ICCDistDespatchHistoryRepository';
import {ICCDistDespatchHistoryRepository} from '../../repositories/ICCDistDespatchHistoryRepository';

export class MappingGetListUseCase {
  constructor(private readonly repository: ICCDistDespatchHistoryRepository) {
    this.repository = repository;
  }

  async execute(params: IMappingGetListParams): Promise<any> {
    return this.repository.MappingGetList(params);
  }
}
