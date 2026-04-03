import {
  IGetRetailerListVr1Params,
  ISakshamRetailerStockRepository,
} from '../../repositories/ISakshamRetailerStockRepository';
import {RetailerStockListResponse} from '../../entities/SakshamCCDistributor/RetailerStockListResponse.entities';

export class GetRetailerListVr1UseCase {
  private readonly repository: ISakshamRetailerStockRepository;

  constructor(repository: ISakshamRetailerStockRepository) {
    this.repository = repository;
  }

  async execute(
    params: IGetRetailerListVr1Params,
  ): Promise<RetailerStockListResponse> {
    return this.repository.GetRetailerListVr1(params);
  }
}
