import {ICCDistDespatchHistoryRepository} from '../../repositories/ICCDistDespatchHistoryRepository';
import {IDespatchGetHistoryParams} from '../../repositories/ICCDistDespatchHistoryRepository';
import {CCDistDespatchHistoryResponse} from '../../entities/SakshamCCDistributor/CCDistDespatchHistoryResponse.entities';

export class DespatchGetHistoryUseCase {
  constructor(private readonly repository: ICCDistDespatchHistoryRepository) {
    this.repository = repository;
  }

  async execute(
    params: IDespatchGetHistoryParams,
  ): Promise<CCDistDespatchHistoryResponse> {
    return this.repository.DespatchGetHistory(params);
  }
}
