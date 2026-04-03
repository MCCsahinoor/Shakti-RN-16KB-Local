import {CCDistDespatchResponse} from '../../entities/SakshamCCDistributor/CCDistDespatchResponse.entities';
import {
  ICCDistCreateDespatchRepository,
  IDespatchGetListParams,
} from '../../repositories/ICCDistCreateDespatchRepository';

export class DespatchGetListUseCase {
  private readonly despatchRepository: ICCDistCreateDespatchRepository;

  constructor(despatchRepository: ICCDistCreateDespatchRepository) {
    this.despatchRepository = despatchRepository;
  }

  async execute(
    params: IDespatchGetListParams,
  ): Promise<CCDistDespatchResponse> {
    return this.despatchRepository.DespatchGetList(params);
  }
}
