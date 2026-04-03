import {
  IGetDetailParams,
  ISakshamRetailerStockRepository,
} from '../../repositories/ISakshamRetailerStockRepository';
import {RetailerStockDetailsResponse} from '../../entities/SakshamCCDistributor/RetailerStockDetailsResponse.entities';

export class GetStockDetailsUseCase {
  private readonly repository: ISakshamRetailerStockRepository;

  constructor(repository: ISakshamRetailerStockRepository) {
    this.repository = repository;
  }

  async execute(
    params: IGetDetailParams,
  ): Promise<RetailerStockDetailsResponse> {
    return this.repository.GetDetail(params);
  }
}
