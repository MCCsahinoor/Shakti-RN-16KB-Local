import {CCDistDespatchDetailResponse} from '../../entities/SakshamCCDistributor/CCDistDespatchDetailResponse.entities';
import {ICCDistDespatchHistoryRepository} from '../../repositories/ICCDistDespatchHistoryRepository';
import {IDespatchGetDetailParams} from '../../repositories/ICCDistDespatchHistoryRepository';

export class DespatchGetDetailUseCase {
  constructor(private readonly repository: ICCDistDespatchHistoryRepository) {
    this.repository = repository;
  }

  async execute(
    params: IDespatchGetDetailParams,
  ): Promise<CCDistDespatchDetailResponse> {
    return this.repository.DespatchGetDetail(params);
  }
}
