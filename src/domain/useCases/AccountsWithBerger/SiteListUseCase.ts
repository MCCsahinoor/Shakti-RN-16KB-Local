import {IChequeInventoryRepository} from '../../repositories/IChequeInventoryRepository';
import {IGetSiteListParams} from '../../repositories/IChequeInventoryRepository';

export class SiteListUseCase {
  constructor(
    private readonly chequeInventoryRepository: IChequeInventoryRepository,
  ) {}

  async execute(params: IGetSiteListParams): Promise<any> {
    return this.chequeInventoryRepository.GetSiteList(params);
  }
}
