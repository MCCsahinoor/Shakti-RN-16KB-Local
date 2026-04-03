import {
  IAccountStatementRepository,
  IGetRetailerListParams,
} from '../../repositories/IAccountStatementRepository';
import {RetailerTypeListResult} from '../../entities/AccountsWithBerger/RetailerTypeList';
export class RetailerTypeListUseCase {
  constructor(
    private readonly retailerTypeListRepository: IAccountStatementRepository,
  ) {}

  async execute(
    params: IGetRetailerListParams,
  ): Promise<RetailerTypeListResult> {
    return this.retailerTypeListRepository.getRetailerList(params);
  }
}
