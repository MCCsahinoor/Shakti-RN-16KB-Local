import {
  IDashboardRepository,
  IPaymentDuesCredentials,
  IPaymentDuesListDataAll,
} from '../../repositories/IDashboardRepository';

export class PaymentPendingUseCase {
  constructor(private readonly dashboardRepository: IDashboardRepository) {}

  async execute(
    credentials: IPaymentDuesCredentials,
  ): Promise<IPaymentDuesListDataAll> {
    return await this.dashboardRepository.GetPaymentDues(credentials);
  }
}
