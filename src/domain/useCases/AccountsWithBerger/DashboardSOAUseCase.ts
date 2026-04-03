import {IGetDashboardSOAParams} from '../../repositories/IAccountStatementRepository';

import {IAccountStatementRepository} from '../../repositories/IAccountStatementRepository';
import {DashboardSOADetailsResult} from '../../entities/AccountsWithBerger/DashboardSOADetails';
export class DashboardSOAUseCase {
  constructor(
    private readonly accountWithBergerRepository: IAccountStatementRepository,
  ) {}

  async execute(
    credentials: IGetDashboardSOAParams,
  ): Promise<DashboardSOADetailsResult> {
    return this.accountWithBergerRepository.getDashboardSOA(credentials);
  }
}
