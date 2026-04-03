import {BalVr1AccountData} from './BalVr1AccountData.entities';
import {BalVr1SummaryData} from './BalVr1SummaryData.entities';

export interface IBalVr1Response {
  accounts: BalVr1AccountData[];
  summary: BalVr1SummaryData;
}

export class BalVr1Response {
  private readonly accounts: BalVr1AccountData[];
  private readonly summary: BalVr1SummaryData;

  constructor(data: any[]) {
    this.accounts =
      data
        .find(item => item.Key === 'Table0')
        ?.Value?.map((item: any) => new BalVr1AccountData(item)) || [];
    this.summary = new BalVr1SummaryData(
      data.find(item => item.Key === 'Table1')?.Value[0] || {
        submitable_yn: 'N',
        ason: '',
        yr: '',
        mnth: '',
      },
    );
  }

  public get Accounts(): BalVr1AccountData[] {
    return this.accounts;
  }

  public get Summary(): BalVr1SummaryData {
    return this.summary;
  }
}
