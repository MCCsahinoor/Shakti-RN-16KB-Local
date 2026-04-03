import {CNDNResponse} from '../entities/AccountsWithBerger/CNDNResponse.entities';

export interface IGetDashboardCNDNReportParams {
  dealerCode: string;
  childCode: string;
  indicator: string;
  fromDate: string;
  toDate: string;
  pgNo: number;
  type: string;
}

export interface ICNDNSummaryRepository {
  GetDashboardCNDNReport(
    credentials: IGetDashboardCNDNReportParams,
  ): Promise<CNDNResponse>;
}
