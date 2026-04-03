import {
  IDashboardRepository,
  ITransactionSummaryCredentials,
  ITransactionSummaryListDataAll,
} from '../../repositories/IDashboardRepository';

export class TransactionSummaryUseCase {
  constructor(private readonly dashboardRepository: IDashboardRepository) {}

  async execute(
    credentials: ITransactionSummaryCredentials,
  ): Promise<ITransactionSummaryListDataAll> {
    return await this.dashboardRepository.GetTransactionSummary(credentials);
  }
}
