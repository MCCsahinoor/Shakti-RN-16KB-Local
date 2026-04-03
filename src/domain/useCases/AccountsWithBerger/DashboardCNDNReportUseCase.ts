import {
  ICNDNSummaryRepository,
  IGetDashboardCNDNReportParams,
} from '../../repositories/ICNDNSummaryRepository';
import {CNDNResponse} from '../../entities/AccountsWithBerger/CNDNResponse.entities';

export class DashboardCNDNReportUseCase {
  private readonly cndnSummaryRepository: ICNDNSummaryRepository;

  constructor(cndnSummaryRepository: ICNDNSummaryRepository) {
    this.cndnSummaryRepository = cndnSummaryRepository;
  }

  async execute(
    credentials: IGetDashboardCNDNReportParams,
  ): Promise<CNDNResponse> {
    return this.cndnSummaryRepository.GetDashboardCNDNReport(credentials);
  }
}
